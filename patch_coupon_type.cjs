const fs = require('fs');

let code = fs.readFileSync('src/app/actions/userRedeemCoupon.ts', 'utf-8');

code = code.replace(/coupon\.plan_granted/g, 'coupon.type');

fs.writeFileSync('src/app/actions/userRedeemCoupon.ts', code);
console.log('Fixed userRedeemCoupon.ts to use coupon.type');
