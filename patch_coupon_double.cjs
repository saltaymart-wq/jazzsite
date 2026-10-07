const fs = require('fs');

let code = fs.readFileSync('src/app/actions/userRedeemCoupon.ts', 'utf-8');

const regex = /if \(coupon\.used_count >= coupon\.max_uses\) \{[\s\S]*?\}[\s\S]*?\/\/ Calculate new expiration date/m;

const replacement = `if (coupon.used_count >= coupon.max_uses) {
    return { success: false, message: \`Coupon quota filled! This coupon had a limit of \${coupon.max_uses} users and is now expired.\` };
  }

  const usedBy = Array.isArray(coupon.used_by_user_ids) ? coupon.used_by_user_ids : [];
  if (usedBy.includes(userId)) {
    return { success: false, message: 'You have already redeemed this coupon.' };
  }

  // Calculate new expiration date`;

if (code.match(regex)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('src/app/actions/userRedeemCoupon.ts', code);
  console.log('Added double-redemption check');
} else {
  console.log('Regex did not match for double-redemption');
}
