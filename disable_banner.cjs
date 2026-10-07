require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function disableBanner() {
  const { data: settings } = await supabaseAdmin.from('admin_settings').select('*').eq('id', 'global').single();
  if (settings) {
    const banner = settings.broadcast_banner || { enabled: false, text: '', variant: 'info' };
    banner.enabled = false;
    await supabaseAdmin.from('admin_settings').update({ broadcast_banner: banner }).eq('id', 'global');
    console.log('Disabled banner in DB');
  }
}
disableBanner();
