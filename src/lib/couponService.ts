import { supabase } from './supabase';
import { Coupon, CouponType, CouponRedemptionResult } from '../types/coupon';
import { UserProfile, UserPlan } from '../types/auth';
import { saveCurrentUser, getCurrentUser, saveUsers, getAllUsers } from './authService';

const COUPONS_STORAGE_KEY = 'saqib_coupons_v1';

// Seed default initial coupons if empty
const getInitialCoupons = (): Coupon[] => {
  const saved = localStorage.getItem(COUPONS_STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {}
  }

  return [
    {
      id: 'cpn-pro-1',
      code: '7862', // 4-digit Pro Coupon
      type: 'pro',
      title: 'Pro Access 30 Days (4-Digit)',
      durationDays: 30,
      maxUses: 15,
      usedCount: 2,
      isActive: true,
      createdAt: new Date().toISOString(),
      expiresAt: null,
      usedByUserIds: ['demo-1', 'demo-2'],
    },
    {
      id: 'cpn-prem-1',
      code: '98241', // 5-digit Premium Coupon
      type: 'premium',
      title: 'Premium Unlimited Access (5-Digit)',
      durationDays: 365,
      maxUses: 10,
      usedCount: 1,
      isActive: true,
      createdAt: new Date().toISOString(),
      expiresAt: null,
      usedByUserIds: ['demo-2'],
    },
    {
      id: 'cpn-cust-1',
      code: 'SAQIB3D', // Custom Quota Coupon
      type: 'custom',
      title: 'Special 3 Days (25 Slips/Day)',
      durationDays: 3,
      maxUses: 20,
      usedCount: 0,
      customSlipLimit: 25,
      isActive: true,
      createdAt: new Date().toISOString(),
      expiresAt: null,
      usedByUserIds: [],
    },
  ];
};

/**
 * Fetch all coupons from Supabase (fallback to localStorage)
 */
export async function fetchCoupons(): Promise<Coupon[]> {
  let localCoupons = getInitialCoupons();

  try {
    const { data, error } = await supabase
      .from('coupons')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
        if (typeof window !== 'undefined') alert('Supabase Fetch Error: ' + error.message);
        console.error('Supabase Fetch Error:', error);
      }
      
      if (data && data.length === 0) {
        if (typeof window !== 'undefined') alert('Supabase Data is EMPTY! The database returned 0 coupons. This means RLS policies are blocking your browser because you are logged in, or the table is empty.');
      }

      if (data && !error && data.length > 0) {
      const mapped: Coupon[] = data.map((d: any) => ({
        id: d.id,
        code: d.code,
        type: d.type as CouponType,
        title: d.title || `${d.type.toUpperCase()} Coupon`,
        durationDays: d.duration_days || 30,
        maxUses: d.max_uses || 10,
        usedCount: d.used_count || 0,
        customSlipLimit: d.custom_slip_limit,
        isActive: d.is_active ?? true,
        createdAt: d.created_at,
        expiresAt: d.expires_at || null,
        usedByUserIds: Array.isArray(d.used_by_user_ids) ? d.used_by_user_ids : [],
      }));

      localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(mapped));
      return mapped;
    }
  } catch (err) {
    console.warn('Supabase coupons fetch notice:', err);
  }

  return localCoupons;
}

/**
 * Save / Create a new coupon in Supabase and local cache
 */
export async function createCoupon(coupon: Omit<Coupon, 'id' | 'createdAt' | 'usedCount' | 'usedByUserIds'>): Promise<Coupon> {
  const newCoupon: Coupon = {
    ...coupon,
    id: 'cpn-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    usedCount: 0,
    usedByUserIds: [],
    createdAt: new Date().toISOString(),
  };

  // 1. Local Cache
  const existing = getInitialCoupons();
  const updated = [newCoupon, ...existing];
  localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(updated));

  // 2. Supabase Cloud Sync
  try {
    const { error } = await supabase.from('coupons').insert([{
          id: newCoupon.id,
          code: newCoupon.code.trim().toUpperCase(),
          type: newCoupon.type,
          title: newCoupon.title,
          duration_days: newCoupon.durationDays,
          max_uses: newCoupon.maxUses,
          used_count: 0,
          custom_slip_limit: newCoupon.customSlipLimit || null,
          is_active: newCoupon.isActive,
          created_at: newCoupon.createdAt,
          expires_at: newCoupon.expiresAt || null,
          used_by_user_ids: [],
        }]);
      if (error) {
        if (typeof window !== 'undefined') alert('Supabase Insert Error: ' + error.message + ' | Details: ' + error.details);
        console.error('Supabase Insert Error:', error);
      }
  } catch (err) {
    console.warn('Supabase insert coupon notice:', err);
  }

  return newCoupon;
}

/**
 * Update an existing coupon
 */
export async function updateCoupon(id: string, updates: Partial<Coupon>): Promise<boolean> {
  const existing = getInitialCoupons();
  const updated = existing.map((c) => (c.id === id ? { ...c, ...updates } : c));
  localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(updated));

  try {
    const payload: any = {};
    if (updates.code !== undefined) payload.code = updates.code.trim().toUpperCase();
    if (updates.title !== undefined) payload.title = updates.title;
    if (updates.durationDays !== undefined) payload.duration_days = updates.durationDays;
    if (updates.maxUses !== undefined) payload.max_uses = updates.maxUses;
    if (updates.customSlipLimit !== undefined) payload.custom_slip_limit = updates.customSlipLimit;
    if (updates.isActive !== undefined) payload.is_active = updates.isActive;

    await supabase.from('coupons').update(payload).eq('id', id);
  } catch (err) {}

  return true;
}

/**
 * Delete a coupon
 */
export async function deleteCoupon(id: string): Promise<boolean> {
  const existing = getInitialCoupons();
  const filtered = existing.filter((c) => c.id !== id);
  localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(filtered));

  try {
    await supabase.from('coupons').delete().eq('id', id);
  } catch (err) {}

  return true;
}

/**
 * Redeem a Coupon for the current user
 */
export async function redeemCoupon(
  code: string,
  user: UserProfile
): Promise<CouponRedemptionResult> {
  const searchCode = code.trim().toUpperCase();
  const coupons = await fetchCoupons();
  const coupon = coupons.find((c) => c.code.toUpperCase() === searchCode);

  if (!coupon) {
    return {
      success: false,
      message: 'Invalid coupon code. Please check and try again.',
    };
  }

  if (!coupon.isActive) {
    return {
      success: false,
      message: 'This coupon code is currently disabled by Admin.',
    };
  }

  // Check if coupon reached max allowed users
  if (coupon.usedCount >= coupon.maxUses) {
    return {
      success: false,
      message: `Coupon quota filled! This coupon had a limit of ${coupon.maxUses} users and is now expired.`,
    };
  }

  // Check if this specific user already claimed this coupon
  if (coupon.usedByUserIds && coupon.usedByUserIds.includes(user.id)) {
    return {
      success: false,
      message: 'You have already redeemed this coupon on your account.',
    };
  }

  // Check expiration date if specified
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    return {
      success: false,
      message: 'This coupon code has expired.',
    };
  }

  // Calculate new expiration date for user
  const newExpiry = new Date(
    Date.now() + coupon.durationDays * 24 * 60 * 60 * 1000
  ).toISOString();

  let targetPlan: UserPlan = 'free';
  if (coupon.type === 'pro') targetPlan = 'pro';
  else if (coupon.type === 'premium') targetPlan = 'premium';
  else if (coupon.type === 'custom') targetPlan = 'custom';

  // 1. Update User Profile
  const updatedUser: UserProfile = {
    ...user,
    plan: targetPlan,
    expiresAt: coupon.type === 'premium' ? null : newExpiry,
    customDailyLimit: coupon.type === 'custom' ? (coupon.customSlipLimit || 25) : undefined,
    redeemedCouponCode: coupon.code,
  };

  saveCurrentUser(updatedUser);

  // Update in all users list
  const allUsers = getAllUsers();
  const updatedAllUsers = allUsers.map((u) => (u.id === user.id ? updatedUser : u));
  saveUsers(updatedAllUsers);

  // Update Supabase profiles table
  try {
    await supabase.from('profiles').update({
      plan: targetPlan,
      expires_at: updatedUser.expiresAt,
    }).eq('id', user.id);
  } catch (e) {}

  // 2. Increment coupon used count and record user
  const updatedUsedUsers = [...(coupon.usedByUserIds || []), user.id];
  const updatedCoupon: Coupon = {
    ...coupon,
    usedCount: coupon.usedCount + 1,
    usedByUserIds: updatedUsedUsers,
  };

  const updatedCoupons = coupons.map((c) => (c.id === coupon.id ? updatedCoupon : c));
  localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(updatedCoupons));

  try {
    await supabase.from('coupons').update({
      used_count: updatedCoupon.usedCount,
      used_by_user_ids: updatedUsedUsers,
    }).eq('id', coupon.id);

    // Record in coupon_redemptions table
    await supabase.from('coupon_redemptions').insert([
      {
        id: 'red-' + Date.now(),
        coupon_id: coupon.id,
        coupon_code: coupon.code,
        user_id: user.id,
        user_email: user.email,
        redeemed_at: new Date().toISOString(),
      },
    ]);
  } catch (e) {}

  let benefitText = '';
  if (coupon.type === 'pro') {
    benefitText = `Upgraded to PRO tier (15 slips/day) for ${coupon.durationDays} days!`;
  } else if (coupon.type === 'premium') {
    benefitText = `Upgraded to PREMIUM tier (Unlimited Slips Lifetime)!`;
  } else {
    benefitText = `Activated Special Custom Quota (${coupon.customSlipLimit || 25} slips/day) for ${coupon.durationDays} days!`;
  }

  return {
    success: true,
    message: `🎉 Success! Coupon "${coupon.code}" redeemed! ${benefitText}`,
    coupon: updatedCoupon,
  };
}

/**
 * Random 4-digit code generator for PRO coupons
 */
export function generate4DigitProCode(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

/**
 * Random 5-digit code generator for PREMIUM coupons
 */
export function generate5DigitPremiumCode(): string {
  return String(Math.floor(10000 + Math.random() * 90000));
}

/**
 * Random Custom code generator
 */
export function generateCustomCouponCode(): string {
  const letters = 'SAQIBVIP';
  const num = Math.floor(100 + Math.random() * 900);
  return `${letters.slice(0, 5)}${num}`;
}
