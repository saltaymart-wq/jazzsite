const fs = require('fs');

let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

// Replace .select('*') with explicit columns
code = code.replace(
  /const \{ data, error \} = await supabase\s*\.from\('admin_settings'\)\s*\.select\('\*'\)/,
  `const { data, error } = await supabase
        .from('admin_settings')
        .select('daily_slip_limit, free_tier_daily_limit, pro_tier_daily_limit, premium_tier_daily_limit, enforce_limit, enforce_watermark, watermark_brand_text, enabled_providers, broadcast_banner')`
);

fs.writeFileSync('src/lib/adminService.ts', code);
console.log('Patched adminService.ts');
