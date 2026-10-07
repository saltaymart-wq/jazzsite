const fs = require('fs');

let code = fs.readFileSync('src/app/actions/admin.ts', 'utf-8');

code = code.replace(/uses_count:/g, 'used_count:');

fs.writeFileSync('src/app/actions/admin.ts', code);
console.log('Fixed uses_count in admin.ts');
