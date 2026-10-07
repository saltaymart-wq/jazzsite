const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

const regex = /CREATE POLICY "Allow all profiles" ON public\.profiles FOR ALL USING \(true\) WITH CHECK \(true\);\s*CREATE POLICY "Allow all admin_settings" ON public\.admin_settings FOR ALL USING \(true\) WITH CHECK \(true\);\s*CREATE POLICY "Allow all audit_slips" ON public\.audit_slips FOR ALL USING \(true\) WITH CHECK \(true\);\s*CREATE POLICY "Allow all coupons" ON public\.coupons FOR ALL USING \(true\) WITH CHECK \(true\);\s*CREATE POLICY "Allow all coupon_redemptions" ON public\.coupon_redemptions FOR ALL USING \(true\) WITH CHECK \(true\);/m;

const replacement = `-- IMPORTANT SECURITY FIX: Only allow users to read their own profile. Lock everything else down.
  -- The admin dashboard uses Server Actions (Service Key) which bypasses RLS safely.
  CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);`;

if (code.match(regex)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Fixed DB Init Script with regex');
} else {
  console.log('Regex still did not match');
}
