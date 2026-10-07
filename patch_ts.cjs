const fs = require('fs');

let code = fs.readFileSync('src/lib/couponService.ts', 'utf-8');
code = code.replace(/planActivated: targetPlan,/, '');

fs.writeFileSync('src/lib/couponService.ts', code);
console.log('Fixed typescript error');
