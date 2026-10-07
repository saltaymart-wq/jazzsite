const fs = require('fs');

let code = fs.readFileSync('src/app/actions/userRedeemCoupon.ts', 'utf-8');

code = code.replace(
  /if \(updateError\) \{\n    return \{ success: false, message: 'Failed to apply coupon to your profile.' \};\n  \}/,
  "if (updateError) {\n    console.error('Update profile error:', updateError);\n    return { success: false, message: 'Failed to apply coupon: ' + updateError.message };\n  }"
);

fs.writeFileSync('src/app/actions/userRedeemCoupon.ts', code);
console.log('Added error logging to userRedeemCoupon');
