require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function testProCoupon() {
  const userId = '3bf9fdff-11a7-43cc-ba28-33ab65510a69'; // saqib

  const payload = {
    plan: 'pro',
    expires_at: new Date().toISOString(),
  };

  const { error: updateError } = await supabaseAdmin
    .from('profiles')
    .update(payload)
    .eq('id', userId);

  console.log('Update PRO Error:', updateError);
}

testProCoupon();
