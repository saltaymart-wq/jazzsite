const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

const regex = /\/\/ If Not Authenticated, show Security PIN Gate[\s\S]*?\}\s*return \(\s*<div className="space-y-6 animate-in fade-in duration-200">/m;

if (code.match(regex)) {
  code = code.replace(regex, '  return (\n      <div className="space-y-6 animate-in fade-in duration-200">');
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Successfully removed login block using regex');
} else {
  console.log('Regex failed');
}
