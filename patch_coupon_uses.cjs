const fs = require('fs');

let code = fs.readFileSync('src/app/actions/userRedeemCoupon.ts', 'utf-8');

code = code.replace(/coupon\.uses_count/g, 'coupon.used_count');
code = code.replace(/uses_count:/g, 'used_count:');

fs.writeFileSync('src/app/actions/userRedeemCoupon.ts', code);
console.log('Fixed uses_count to used_count in userRedeemCouponAction');
