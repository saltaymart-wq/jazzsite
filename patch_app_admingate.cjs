const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace dynamic import of AdminPanel with AdminGate
code = code.replace(
  /const AdminPanel = dynamic\(\(\) => import\('\.\/components\/AdminPanel'\)\.then\(mod => mod\.AdminPanel\), \{ ssr: false \}\);/,
  "const AdminGate = dynamic(() => import('./components/AdminGate').then(mod => mod.AdminGate), { ssr: false });"
);

// Replace <AdminPanel ... /> with <AdminGate ... />
code = code.replace(/<AdminPanel/g, '<AdminGate');

fs.writeFileSync('src/App.tsx', code);
console.log('Updated App.tsx to use AdminGate');
