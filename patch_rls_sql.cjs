const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

// Replace the bad policies with good policies in the AdminPanel UI
const badPoliciesStr = `  CREATE POLICY "Allow all profiles" ON public.profiles FOR ALL USING (true) WITH CHECK (true);
  CREATE POLICY "Allow all admin_settings" ON public.admin_settings FOR ALL USING (true) WITH CHECK (true);
  CREATE POLICY "Allow all audit_slips" ON public.audit_slips FOR ALL USING (true) WITH CHECK (true);
  CREATE POLICY "Allow all coupons" ON public.coupons FOR ALL USING (true) WITH CHECK (true);
  CREATE POLICY "Allow all coupon_redemptions" ON public.coupon_redemptions FOR ALL USING (true) WITH CHECK (true);`;

const goodPoliciesStr = `  -- IMPORTANT SECURITY FIX: Only allow users to read their own profile. Lock everything else down.
  -- The admin dashboard uses Server Actions (Service Key) which bypasses RLS safely.
  CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);`;

if (code.includes(badPoliciesStr)) {
  code = code.replace(badPoliciesStr, goodPoliciesStr);
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Fixed DB Init Script in AdminPanel.tsx');
} else {
  console.log('Could not find bad policies in AdminPanel.tsx to replace');
}
