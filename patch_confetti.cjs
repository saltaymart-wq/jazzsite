const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace("import confetti from 'canvas-confetti';", "");
code = code.replace(/confetti\(\{/g, "import('canvas-confetti').then((mod) => {\n        const confetti = mod.default;\n        confetti({");

// Close the then block properly!
// Wait, regex might be tricky if there's multiple lines.
// Let's do it precisely.
code = code.replace(/import\('canvas-confetti'\)\.then\(\(mod\) => \{\n        const confetti = mod\.default;\n        confetti\(\{ particleCount: 50, spread: 60, origin: \{ y: 0.8 \}, colors: \['#84142D', '#D4B8B1', '#00A859'\] \}\);\n/g,
  "import('canvas-confetti').then((mod) => {\n        const confetti = mod.default;\n        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#84142D', '#D4B8B1', '#00A859'] });\n      });\n");

fs.writeFileSync('src/App.tsx', code);
console.log('confetti dynamically imported');
