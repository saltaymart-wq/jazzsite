const fs = require('fs');

let code = fs.readFileSync('src/components/UpgradeModal.tsx', 'utf-8');

code = code.replace(
  /const WHATSAPP_NUMBER = '92348936242';/,
  "const WHATSAPP_NUMBER = '923478936242';"
);

fs.writeFileSync('src/components/UpgradeModal.tsx', code);
console.log('Updated WhatsApp number');
