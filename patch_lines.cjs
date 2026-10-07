const fs = require('fs');

let lines = fs.readFileSync('src/App.tsx', 'utf-8').split('\n');
let newLines = [];

for (let i = 0; i < lines.length; i++) {
  newLines.push(lines[i]);
  if (lines[i].includes("import('canvas-confetti').then((mod) => {")) {
    newLines.push(lines[i+1]);
    newLines.push(lines[i+2]);
    newLines.push("      });"); // add closing block
    i += 2; // skip the next two lines as we just added them
  }
}

fs.writeFileSync('src/App.tsx', newLines.join('\n'));
console.log('Fixed block lines exactly');
