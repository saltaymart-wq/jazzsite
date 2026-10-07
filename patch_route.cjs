const fs = require('fs');

let code = fs.readFileSync('src/app/api/generate-receipt/route.ts', 'utf-8');

// Fix buffer issue
code = code.replace(
  /file: screenshotBuffer,/,
  "file: Buffer.from(screenshotBuffer),"
);

fs.writeFileSync('src/app/api/generate-receipt/route.ts', code);
console.log('Fixed route.ts typings');
