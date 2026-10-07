const fs = require('fs');

let code = fs.readFileSync('src/app/actions/userRedeemCoupon.ts', 'utf-8');

const regex = /plan: coupon\.type,\s*expires_at: expiresAtFinal,\s*\};/m;

const replacement = `plan: coupon.type,
    expires_at: expiresAtFinal,
    redeemed_coupon_code: searchCode,
  };`;

if (code.match(regex)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('src/app/actions/userRedeemCoupon.ts', code);
  console.log('Fixed redeemed_coupon_code saving in userRedeemCouponAction');
} else {
  console.log('Regex did not match in userRedeemCoupon.ts');
}
