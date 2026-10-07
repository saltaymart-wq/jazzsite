require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function fixUser() {
  const email = 'saqibsaqibsaqib@gmail.com';
  
  // Find user
  const { data: users, error } = await supabaseAdmin.from('profiles').select('*').eq('email', email);
  if (error || !users || users.length === 0) {
    console.log('User not found:', error);
    return;
  }
  
  const user = users[0];
  console.log('Found user:', user);
  
  // Update custom_daily_limit to 2
  const { error: updateError } = await supabaseAdmin
    .from('profiles')
    .update({ custom_daily_limit: 2 })
    .eq('id', user.id);
    
  if (updateError) {
    console.log('Update Error:', updateError);
  } else {
    console.log('Successfully updated custom_daily_limit to 2 for', email);
  }
}

fixUser();
