const fs = require('fs');
let code = fs.readFileSync('src/lib/couponService.ts', 'utf-8');

code = code.replace(
  /if \(data && !error && data\.length > 0\) \{/,
  `if (error) {
        if (typeof window !== 'undefined') alert('Supabase Fetch Error: ' + error.message);
        console.error('Supabase Fetch Error:', error);
      }
      if (data && !error && data.length > 0) {`
);

fs.writeFileSync('src/lib/couponService.ts', code);
console.log('Added alert to fetchCoupons');
