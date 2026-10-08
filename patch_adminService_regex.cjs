const fs = require('fs');

let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

const regex = /await directAdminUpdateUserPlan\(userId,\s*newPlan,\s*customDailyLimit\);/g;

if (regex.test(code)) {
  code = code.replace(regex, 'await directAdminUpdateUserPlan(userId, newPlan, customDailyLimit, expiresAt);');
  fs.writeFileSync('src/lib/adminService.ts', code);
  console.log('Fixed adminService with regex');
} else {
  console.log('Regex failed');
}
