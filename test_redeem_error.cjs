require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function testRedeem() {
  const userId = '1a0210f4-5ef0-48cf-8d96-b08e2fbb3d85'; // just some dummy uuid
  // Let's first fetch a real user
  const { data: users } = await supabase.from('profiles').select('id, email').limit(1);
  if (!users || users.length === 0) {
    console.log('No users found to test');
    return;
  }
  const user = users[0];
  console.log('Testing with user:', user);

  // Fetch a coupon
  const { data: coupons } = await supabase.from('coupons').select('id, code, type').limit(1);
  if (!coupons || coupons.length === 0) {
    console.log('No coupons found to test');
    return;
  }
  const coupon = coupons[0];
  console.log('Testing with coupon:', coupon);

  // Try updating profile
  const payload = {
    plan: coupon.type,
    expires_at: new Date().toISOString()
  };

  const { data, error } = await supabase
    .from('profiles')
    .update(payload)
    .eq('id', user.id);

  console.log('Update Result:', { data, error });
}

testRedeem();
