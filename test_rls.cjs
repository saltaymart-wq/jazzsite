const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://wkkczzrsgakefciaqcqf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indra2N6enJzZ2FrZWZjaWFxY3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEyNjIwMDAsImV4cCI6MjEwNjgzODAwMH0.FuNU_RhHYd4i7_VrPkWReAT2e8xPoo7lMiYcK_Gv8XA';
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  // Let's sign in as an admin or test user if we can, or just fetch directly.
  // Actually, we can fetch RLS policies using service_role!
  const serviceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indra2N6enJzZ2FrZWZjaWFxY3FmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MTI2MjAwMCwiZXhwIjoyMTA2ODM4MDAwfQ.FJnayo4njqvtSZjv2SgtUAPGG7ClsEJsTHV1Rbz_Ep0';
  const adminClient = createClient(supabaseUrl, serviceKey);
  
  const { data, error } = await adminClient.rpc('get_policies_for_table', { table_name: 'coupons' });
  // Supabase doesn't have a default RPC for this.
  // Let's query pg_policies!
  const { data: policies, error: polErr } = await adminClient
    .from('pg_policies')
    .select('*')
    .eq('tablename', 'coupons');
    
  console.log("Policies Error:", polErr?.message);
  if (policies) console.log("Policies:", policies);
}

test();
