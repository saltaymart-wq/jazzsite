const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://wkkczzrsgakefciaqcqf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indra2N6enJzZ2FrZWZjaWFxY3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEyNjIwMDAsImV4cCI6MjEwNjgzODAwMH0.FuNU_RhHYd4i7_VrPkWReAT2e8xPoo7lMiYcK_Gv8XA';
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  const { data, error } = await supabase.from('coupons').insert([{
    id: 'cpn-123456',
    code: 'SAQIB999',
    type: 'custom',
    title: 'Custom Coupon',
    duration_days: 3,
    max_uses: 20,
    used_count: 0,
    custom_slip_limit: 2,
    is_active: true,
    created_at: new Date().toISOString(),
    expires_at: null,
    used_by_user_ids: []
  }]);
  
  console.log("Insert Result:", { data, error });
}

test();
