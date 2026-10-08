const fs = require('fs');

let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

const target = `    try {
      await directAdminUpdateUserPlan(userId, newPlan, customDailyLimit);
    } catch (e) {
      console.warn('Server Action Profile Update Failed:', e);
    }`;

const replacement = `    try {
      await directAdminUpdateUserPlan(userId, newPlan, customDailyLimit, expiresAt);
    } catch (e) {
      console.error('Server Action Profile Update Failed:', e);
      // Optional: You could throw here if you want the UI to show an error popup
      // throw e;
    }`;

if (code.includes(target)) {
  code = code.replace(target, replacement);
  fs.writeFileSync('src/lib/adminService.ts', code);
  console.log('Fixed adminService.ts update payload');
} else {
  console.log('Could not find target in adminService.ts');
}
