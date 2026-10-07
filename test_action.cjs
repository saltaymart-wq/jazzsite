require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function testAction() {
  const userId = '3bf9fdff-11a7-43cc-ba28-33ab65510a69'; // saqib
  const code = 'SAQIB999';
  const customDailyLimitFallback = 25;

  const searchCode = code.trim().toUpperCase();

  const { data: coupon, error } = await supabaseAdmin
    .from('coupons')
    .select('*')
    .eq('code', searchCode)
    .single();

  if (error || !coupon) {
    console.log('Coupon Error:', error);
    return;
  }

  let durationDays = coupon.duration_days || 30; // default
  
  const newExpiry = new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000).toISOString();
  const expiresAtFinal = coupon.type === 'premium' ? null : newExpiry;
  const customLimit = coupon.type === 'custom' ? (coupon.custom_daily_limit || customDailyLimitFallback) : undefined;

  const payload = {
    plan: coupon.type,
    expires_at: expiresAtFinal,
  };
  if (customLimit !== undefined) {
    payload.custom_daily_limit = customLimit;
  }

  console.log('Update Payload:', payload);

  const { error: updateError } = await supabaseAdmin
    .from('profiles')
    .update(payload)
    .eq('id', userId);

  console.log('Update Error:', updateError);
}

testAction();
