const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

const startStr = "// If Not Authenticated, show Security PIN Gate";
const startIndex = code.indexOf(startStr);

if (startIndex !== -1) {
  const endStr = "  return (\n      <div className=\"space-y-6 animate-in fade-in duration-200\">";
  const endIndex = code.indexOf(endStr);
  
  if (endIndex !== -1) {
    code = code.substring(0, startIndex) + code.substring(endIndex);
    fs.writeFileSync('src/components/AdminPanel.tsx', code);
    console.log('Removed if(!isAuthenticated) block perfectly');
  } else {
    console.log('Could not find main return statement');
  }
} else {
  console.log('Could not find start of if(!isAuthenticated) block');
}
