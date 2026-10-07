const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

if (!code.includes('last_slip_date')) {
  code = code.replace(
    /ALTER TABLE public\.profiles ADD COLUMN IF NOT EXISTS redeemed_coupon_code VARCHAR\(50\) NULL;/g,
    "ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS redeemed_coupon_code VARCHAR(50) NULL;\n  ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS last_slip_date TIMESTAMPTZ NULL;\n  ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS total_slips_created INT DEFAULT 0;"
  );
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Added last_slip_date to AdminPanel DB init');
}
