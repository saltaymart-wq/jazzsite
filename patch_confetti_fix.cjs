const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// The regex I used earlier ate the `});` or didn't insert it.
// Let's manually replace the broken block:
code = code.replace(
  /import\('canvas-confetti'\)\.then\(\(mod\) => \{\n        const confetti = mod\.default;\n        confetti\(\{ particleCount: 50, spread: 60, origin: \{ y: 0\.8 \}, colors: \['#84142D', '#D4B8B1', '#00A859'\] \}\);\n      \n      if \(!currentUser\) \{/g,
  "import('canvas-confetti').then((mod) => {\n        const confetti = mod.default;\n        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#84142D', '#D4B8B1', '#00A859'] });\n      });\n      \n      if (!currentUser) {"
);

// Second block:
code = code.replace(
  /import\('canvas-confetti'\)\.then\(\(mod\) => \{\n        const confetti = mod\.default;\n        confetti\(\{ particleCount: 50, spread: 60, origin: \{ y: 0\.8 \}, colors: \['#84142D', '#D4B8B1', '#00A859'\] \}\);\n        showToast\('Receipt PNG generated locally!'\);/g,
  "import('canvas-confetti').then((mod) => {\n        const confetti = mod.default;\n        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#84142D', '#D4B8B1', '#00A859'] });\n      });\n        showToast('Receipt PNG generated locally!');"
);

fs.writeFileSync('src/App.tsx', code);
console.log('Fixed confetti syntax');
