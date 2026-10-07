const fs = require('fs');

let code = fs.readFileSync('src/app/actions/incrementQuota.ts', 'utf-8');

code = code.replace(/\\\`Server quota reached\. Your plan allows \\\$\{limit\} slips\/day\. Upgrade to Premium!\\\`/g, "`Server quota reached. Your plan allows ${limit} slips/day. Upgrade to Premium!`");

fs.writeFileSync('src/app/actions/incrementQuota.ts', code);
console.log('Fixed template literal syntax');
