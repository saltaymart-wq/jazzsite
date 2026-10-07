const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const str1 = `      import('canvas-confetti').then((mod) => {
        const confetti = mod.default;
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#84142D', '#D4B8B1', '#00A859'] });
      
      if (!currentUser) {`;

const rep1 = `      import('canvas-confetti').then((mod) => {
        const confetti = mod.default;
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#84142D', '#D4B8B1', '#00A859'] });
      });
      if (!currentUser) {`;

code = code.replace(str1, rep1);

const str2 = `        import('canvas-confetti').then((mod) => {
        const confetti = mod.default;
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#84142D', '#D4B8B1', '#00A859'] });
        showToast('Receipt PNG generated locally!');`;

const rep2 = `        import('canvas-confetti').then((mod) => {
        const confetti = mod.default;
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#84142D', '#D4B8B1', '#00A859'] });
        });
        showToast('Receipt PNG generated locally!');`;

code = code.replace(str2, rep2);

fs.writeFileSync('src/App.tsx', code);
console.log('Fixed syntax strictly');
