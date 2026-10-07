const fs = require('fs');

let code = fs.readFileSync('src/app/actions/incrementQuota.ts', 'utf-8');

code = code.replace(
  /\.select\('plan, custom_daily_limit, slips_created_today, last_slip_date'\)/,
  ".select('plan, custom_daily_limit, slips_created_today, last_slip_date, total_slips_created')"
);

fs.writeFileSync('src/app/actions/incrementQuota.ts', code);
console.log('Fixed missing selection in incrementQuota.ts');
