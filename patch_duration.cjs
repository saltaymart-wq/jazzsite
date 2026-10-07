const fs = require('fs');

let code = fs.readFileSync('src/app/actions/userRedeemCoupon.ts', 'utf-8');

code = code.replace(
  /let durationDays = 30; \/\/ default\n  if \(coupon\.type === 'premium'\) \{\n    durationDays = 365; \/\/ premium is technically unlimited but let's say 1 year or handle as null\n  \}/,
  "let durationDays = coupon.duration_days || 30;"
);

fs.writeFileSync('src/app/actions/userRedeemCoupon.ts', code);
console.log('Fixed durationDays logic');
