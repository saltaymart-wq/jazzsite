const fs = require('fs');

let code = fs.readFileSync('src/types/admin.ts', 'utf-8');

code = code.replace(
  /broadcastBanner:\s*\{\s*enabled:\s*true,\s*text:\s*'[^']+',/,
  "broadcastBanner: {\n    enabled: false,\n    text: '',"
);

fs.writeFileSync('src/types/admin.ts', code);
console.log('Disabled banner in defaults');
