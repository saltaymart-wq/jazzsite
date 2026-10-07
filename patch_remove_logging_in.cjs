const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

code = code.replace(
  /setIsLoggingIn\(true\);\s*const success = await verifyAdminLogin\(enteredPin\.trim\(\)\);\s*setIsLoggingIn\(false\);/,
  "const success = await verifyAdminLogin(enteredPin.trim());"
);

fs.writeFileSync('src/components/AdminPanel.tsx', code);
console.log('Removed isLoggingIn');
