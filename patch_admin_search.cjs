const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

const target = 'u.customId.toLowerCase().includes(q)';
const replacement = '(u.customId || "").toLowerCase().includes(q)';

if (code.includes(target)) {
  code = code.replace(target, replacement);
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Fixed defensive search in AdminPanel.tsx');
} else {
  console.log('Could not find target in AdminPanel.tsx');
}
