const fs = require('fs');

let code = fs.readFileSync('src/app/actions/userRedeemCoupon.ts', 'utf-8');

code = code.replace(
  /const customLimit = coupon\.type === 'custom' \? \(coupon\.custom_daily_limit \|\| customDailyLimitFallback\) : undefined;/,
  "const customLimit = coupon.type === 'custom' ? (coupon.custom_slip_limit || customDailyLimitFallback) : undefined;"
);

fs.writeFileSync('src/app/actions/userRedeemCoupon.ts', code);
console.log('Fixed custom limit reading in userRedeemCoupon');
