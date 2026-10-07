const fs = require('fs');
let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

code = code.replace(
  /admin_pin: settings\.adminPin,\s*daily_slip_limit: settings\.dailySlipLimit,/,
  "daily_slip_limit: settings.dailySlipLimit,"
);

fs.writeFileSync('src/lib/adminService.ts', code);
console.log('Reverted admin_pin in saveAdminSettings');
