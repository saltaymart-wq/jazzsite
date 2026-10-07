require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function fixConstraint() {
  const { data, error } = await supabaseAdmin.rpc('run_sql', {
    sql: `
      ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_plan_check;
      ALTER TABLE profiles ADD CONSTRAINT profiles_plan_check CHECK (plan IN ('free', 'pro', 'premium', 'custom'));
    `
  });
  console.log('Constraint Fix Result:', error || 'Success');
}

fixConstraint();
