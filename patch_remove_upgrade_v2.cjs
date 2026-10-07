const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

code = code.replace(
  /\{currentUser\.plan !== 'premium' && onOpenUpgrade && \(\s*<button[\s\S]*?UPGRADE\s*<\/button>\s*\)\}/,
  ""
);

fs.writeFileSync('src/components/Navbar.tsx', code);
console.log('Removed UPGRADE block');
