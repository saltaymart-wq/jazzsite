const fs = require('fs');

let code = fs.readFileSync('src/app/actions/userRedeemCoupon.ts', 'utf-8');

const regex = /\/\/ Increment coupon uses[\s\S]*?await supabaseAdmin[\s\S]*?\.from\('coupons'\)[\s\S]*?\.update\(\{ used_count: coupon\.used_count \+ 1 \}\)[\s\S]*?\.eq\('id', coupon\.id\);/m;

const replacement = `// Increment coupon uses and record user ID
  await supabaseAdmin
    .from('coupons')
    .update({ 
      used_count: coupon.used_count + 1,
      used_by_user_ids: [...usedBy, userId]
    })
    .eq('id', coupon.id);`;

if (code.match(regex)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('src/app/actions/userRedeemCoupon.ts', code);
  console.log('Fixed array append in used_by_user_ids');
} else {
  console.log('Regex did not match for array append');
}
