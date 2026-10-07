const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

const regex = /\{\/\* Database Setup & SQL Helper \*\/\}\s*<div className="p-5 rounded-2xl bg-\[\#141A16\][\s\S]*?<\/div>\s*<\/div>\s*<\/div>/m;

if (code.match(regex)) {
  code = code.replace(regex, '');
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Removed Database Setup banner from AdminPanel.tsx');
} else {
  console.log('Regex did not match Database Setup banner');
}
