'use server';

import { supabaseAdmin } from '../../lib/supabase-server';
import { CouponRedemptionResult } from '../../types/coupon';

export async function userRedeemCouponAction(
  userId: string,
  code: string,
  customDailyLimitFallback: number = 25
): Promise<{ success: boolean; message: string; targetPlan?: string; expiresAt?: string | null; customLimit?: number }> {
  const searchCode = code.trim().toUpperCase();

  // Fetch coupon securely with admin privileges
  const { data: coupon, error } = await supabaseAdmin
    .from('coupons')
    .select('*')
    .eq('code', searchCode)
    .single();

  if (error || !coupon) {
    return { success: false, message: 'Invalid coupon code. Please check and try again.' };
  }

  if (!coupon.is_active) {
    return { success: false, message: 'This coupon code is currently disabled by Admin.' };
  }

  if (coupon.uses_count >= coupon.max_uses) {
    return { success: false, message: `Coupon quota filled! This coupon had a limit of ${coupon.max_uses} users and is now expired.` };
  }

  // Calculate new expiration date
  let durationDays = coupon.duration_days || 30;
  
  const newExpiry = new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000).toISOString();
  const expiresAtFinal = coupon.type === 'premium' ? null : newExpiry;
  const customLimit = coupon.type === 'custom' ? (coupon.custom_daily_limit || customDailyLimitFallback) : undefined;

  // Update User Profile
  const payload: any = {
    plan: coupon.type,
    expires_at: expiresAtFinal,
  };
  if (customLimit !== undefined) {
    payload.custom_daily_limit = customLimit;
  }

  const { error: updateError } = await supabaseAdmin
    .from('profiles')
    .update(payload)
    .eq('id', userId);

  if (updateError) {
    console.error('Update profile error:', updateError);
    return { success: false, message: 'Failed to apply coupon: ' + updateError.message };
  }

  // Increment coupon uses
  await supabaseAdmin
    .from('coupons')
    .update({ uses_count: coupon.uses_count + 1 })
    .eq('id', coupon.id);

  return {
    success: true,
    message: 'Coupon applied successfully!',
    targetPlan: coupon.type,
    expiresAt: expiresAtFinal,
    customLimit,
  };
}
