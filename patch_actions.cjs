const fs = require('fs');

let code = fs.readFileSync('src/lib/couponService.ts', 'utf-8');

// Add imports
code = code.replace(
  "import { supabase } from './supabase';",
  "import { supabase } from './supabase';\nimport { adminFetchCoupons, adminCreateCoupon, adminUpdateCoupon, adminDeleteCoupon } from '../app/actions/directAdminCoupons';"
);

// Replace fetchCoupons
code = code.replace(
  /const \{ data, error \} = await supabase[\s\S]*?\.order\('created_at', \{ ascending: false \}\);/,
  "const { data, error } = await adminFetchCoupons();"
);

// Replace createCoupon insert
code = code.replace(
  /const \{ error \} = await supabase\.from\('coupons'\)\.insert\(\[\{[\s\S]*?\}\]\);/,
  `const payload = {
          id: newCoupon.id,
          code: newCoupon.code.trim().toUpperCase(),
          type: newCoupon.type,
          title: newCoupon.title,
          duration_days: newCoupon.durationDays,
          max_uses: newCoupon.maxUses,
          used_count: 0,
          custom_slip_limit: newCoupon.customSlipLimit || null,
          is_active: newCoupon.isActive,
          created_at: newCoupon.createdAt,
          expires_at: newCoupon.expiresAt || null,
          used_by_user_ids: [],
        };
        const { error } = await adminCreateCoupon(payload);`
);

// Replace updateCoupon
code = code.replace(
  /const \{ error \} = await supabase\s*\.from\('coupons'\)\s*\.update\(\{\s*is_active: isActive,\s*\}\)\s*\.eq\('id', id\);/,
  "const { error } = await adminUpdateCoupon(id, { is_active: isActive });"
);

// Replace deleteCoupon
code = code.replace(
  /const \{ error \} = await supabase\.from\('coupons'\)\.delete\(\)\.eq\('id', id\);/,
  "const { error } = await adminDeleteCoupon(id);"
);

// Remove the alert code that we added for debugging, keep it clean
code = code.replace(
  /if \(error\) \{\s*if \(typeof window !== 'undefined'\) alert\('Supabase Fetch Error: ' \+ error\.message\);\s*console\.error\('Supabase Fetch Error:', error\);\s*\}\s*if \(data && data\.length === 0\) \{\s*if \(typeof window !== 'undefined'\) alert\('Supabase Data is EMPTY! The database returned 0 coupons. This means RLS policies are blocking your browser because you are logged in, or the table is empty.'\);\s*\}/g,
  ""
);

code = code.replace(
  /if \(error\) \{\s*if \(typeof window !== 'undefined'\) alert\('Supabase Insert Error: ' \+ error\.message \+ ' \| Details: ' \+ error\.details\);\s*console\.error\('Supabase Insert Error:', error\);\s*\}/g,
  ""
);

fs.writeFileSync('src/lib/couponService.ts', code);
console.log('Successfully patched couponService.ts to use Server Actions');
