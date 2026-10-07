const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://wkkczzrsgakefciaqcqf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indra2N6enJzZ2FrZWZjaWFxY3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEyNjIwMDAsImV4cCI6MjEwNjgzODAwMH0.FuNU_RhHYd4i7_VrPkWReAT2e8xPoo7lMiYcK_Gv8XA';
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  const { data, error } = await supabase.from('coupons').select('code, created_at').order('created_at', { ascending: false });
  console.log("Coupons:", data);
}

test();
