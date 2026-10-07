const fs = require('fs');
let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

code = code.replace(
  /select\('daily_slip_limit, free_tier_daily_limit, pro_tier_daily_limit, premium_tier_daily_limit, enforce_limit, enforce_watermark, watermark_brand_text, enabled_providers, broadcast_banner'\)/,
  "select('daily_slip_limit, free_tier_daily_limit, pro_tier_daily_limit, premium_tier_daily_limit, enforce_limit, enforce_watermark, watermark_brand_text, enabled_providers, broadcast_banner, allow_classic_engines')"
);

code = code.replace(
  /adminPin: data\.admin_pin \|\| local\.adminPin,/,
  "adminPin: local.adminPin,"
);

code = code.replace(
  /admin_pin: settings\.adminPin,/,
  ""
);

fs.writeFileSync('src/lib/adminService.ts', code);
console.log('Fixed adminService.ts');
