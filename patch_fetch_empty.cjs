const fs = require('fs');
let code = fs.readFileSync('src/lib/couponService.ts', 'utf-8');

code = code.replace(
  /if \(error\) \{\s*if \(typeof window !== 'undefined'\) alert\('Supabase Fetch Error: ' \+ error\.message\);\s*console\.error\('Supabase Fetch Error:', error\);\s*\}\s*if \(data && !error && data\.length > 0\) \{/,
  `if (error) {
        if (typeof window !== 'undefined') alert('Supabase Fetch Error: ' + error.message);
        console.error('Supabase Fetch Error:', error);
      }
      
      if (data && data.length === 0) {
        if (typeof window !== 'undefined') alert('Supabase Data is EMPTY! The database returned 0 coupons. This means RLS policies are blocking your browser because you are logged in, or the table is empty.');
      }

      if (data && !error && data.length > 0) {`
);

fs.writeFileSync('src/lib/couponService.ts', code);
console.log('Added empty data alert to fetchCoupons');
