const fs = require('fs');
let code = fs.readFileSync('src/lib/couponService.ts', 'utf-8');

code = code.replace(
  /await supabase\.from\('coupons'\)\.update\(payload\)\.eq\('id', id\);/g,
  "await adminUpdateCoupon(id, payload);"
);

code = code.replace(
  /await supabase\.from\('coupons'\)\.update\(\{\s*used_count: updatedCoupon\.usedCount,\s*used_by_user_ids: updatedUsedUsers,\s*\}\)\.eq\('id', coupon\.id\);/g,
  "await adminUpdateCoupon(coupon.id, { used_count: updatedCoupon.usedCount, used_by_user_ids: updatedUsedUsers });"
);

code = code.replace(
  /await supabase\.from\('coupons'\)\.delete\(\)\.eq\('id', id\);/g,
  "await adminDeleteCoupon(id);"
);

fs.writeFileSync('src/lib/couponService.ts', code);
console.log('Fixed updates and deletes');
