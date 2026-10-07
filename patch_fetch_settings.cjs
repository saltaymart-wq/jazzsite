const fs = require('fs');

// 1. Add `adminFetchSettings` to directAdminSystem.ts
let systemCode = fs.readFileSync('src/app/actions/directAdminSystem.ts', 'utf-8');
if (!systemCode.includes('adminFetchSettings')) {
  systemCode += `

export async function adminFetchSettings() {
  const { data, error } = await supabaseAdmin
    .from('admin_settings')
    .select('daily_slip_limit, free_tier_daily_limit, pro_tier_daily_limit, premium_tier_daily_limit, enforce_limit, enforce_watermark, watermark_brand_text, enabled_providers, broadcast_banner, allow_classic_engines')
    .eq('id', 'global')
    .maybeSingle();
  return { data, error };
}
`;
  fs.writeFileSync('src/app/actions/directAdminSystem.ts', systemCode);
  console.log('Added adminFetchSettings to directAdminSystem.ts');
}

// 2. Patch adminService.ts to use it
let adminCode = fs.readFileSync('src/lib/adminService.ts', 'utf-8');
adminCode = adminCode.replace(
  "import { adminFetchUsers",
  "import { adminFetchSettings, adminFetchUsers"
);

adminCode = adminCode.replace(
  /const \{ data, error \} = await supabase\s*\.from\('admin_settings'\)\s*\.select\('daily_slip_limit, free_tier_daily_limit, pro_tier_daily_limit, premium_tier_daily_limit, enforce_limit, enforce_watermark, watermark_brand_text, enabled_providers, broadcast_banner, allow_classic_engines'\)\s*\.eq\('id', 'global'\)\s*\.maybeSingle\(\);/,
  "const { data, error } = await adminFetchSettings();"
);

fs.writeFileSync('src/lib/adminService.ts', adminCode);
console.log('Patched adminService.ts to use adminFetchSettings');
