const fs = require('fs');

let code = fs.readFileSync('src/utils/exportUtils.ts', 'utf-8');

code = code.replace(/await toBlob/g, "await (await import('html-to-image')).toBlob");

fs.writeFileSync('src/utils/exportUtils.ts', code);
console.log('Fixed toBlob in exportUtils');
