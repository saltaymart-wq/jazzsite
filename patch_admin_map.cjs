const fs = require('fs');

let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

const regex = /totalSlipsCreated: row\.total_slips_created \|\| 0,\s*\}\)\);/m;

const replacement = `totalSlipsCreated: row.total_slips_created || 0,
          customDailyLimit: row.custom_daily_limit || undefined,
          redeemedCouponCode: row.redeemed_coupon_code || undefined,
        }));`;

if (code.match(regex)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('src/lib/adminService.ts', code);
  console.log('Fixed missing fields in fetchUsers mapping');
} else {
  console.log('Regex did not match in adminService.ts');
}
