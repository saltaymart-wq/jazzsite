const fs = require('fs');
let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

// The original code was: await handleSaveSettings({ adminPin: newPin });
const pinChangeRegex = /await handleSaveSettings\(\{ adminPin: newPin \}\);/;

const replacement = `
      try {
        const { adminChangePin } = await import('../app/actions/adminChangePin');
        await adminChangePin(newPin);
        
        // Update local settings just so UI knows
        setLocalSettings({...localSettings, adminPin: newPin});
      } catch (err: any) {
        setPinChangeMsg('Error changing PIN: ' + err.message);
        return;
      }
`;

if (code.match(pinChangeRegex)) {
  code = code.replace(pinChangeRegex, replacement);
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Fixed PIN change handler in AdminPanel');
} else {
  console.log('Regex did not match in AdminPanel');
}
