import { UserPlan, UserProfile } from '../types/auth';

/**
 * Maps a Supabase `profiles` table row into the client `UserProfile` model.
 */
export function mapProfileRowToUserProfile(
  row: Record<string, any>,
  fallback?: { id?: string; email?: string; username?: string }
): UserProfile {
  const email = (row.email || fallback?.email || '').trim();
  const id = String(row.id || fallback?.id || '');
  const defaultUsername = email ? email.split('@')[0] : 'User';

  return {
    id,
    customId: row.custom_id || `USR-${id.slice(0, 4).toUpperCase() || '0000'}`,
    email,
    username: row.username || fallback?.username || defaultUsername,
    plan: (row.plan as UserPlan) || 'free',
    createdAt: row.created_at || new Date().toISOString(),
    expiresAt: row.expires_at || null,
    customDailyLimit: row.custom_daily_limit ?? undefined,
    redeemedCouponCode: row.redeemed_coupon_code ?? undefined,
    slipsCreatedToday: row.slips_created_today ?? 0,
    totalSlipsCreated: row.total_slips_created ?? 0,
  };
}
