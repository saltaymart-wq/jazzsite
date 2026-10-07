const fs = require('fs');
let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

code = code.replace(
  /daily_slip_limit: settings\.dailySlipLimit,/,
  "admin_pin: settings.adminPin,\n        daily_slip_limit: settings.dailySlipLimit,"
);

fs.writeFileSync('src/lib/adminService.ts', code);
console.log('Fixed admin_pin not saving in adminService.ts');
