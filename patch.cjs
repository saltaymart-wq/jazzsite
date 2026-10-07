const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// I will just use a regex to be safe
content = content.replace(
  /\} catch \(error\) \{\s+console\.error\(error\);\s+showToast\('Failed to generate receipt\. Please try again\.'\);\s+\} finally \{/g,
  `} catch (error) {
      console.error('Backend failed, using local secure generation fallback:', error);
      showToast('Server busy, generating receipt securely on your device...');
      try {
        const fileName = \`\${slipData.provider}-slip-\${slipData.tid.replace(/[^a-zA-Z0-9]/g, '')}\`;
        await downloadSlipAsPng(slipRef.current, fileName);
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#84142D', '#D4B8B1', '#00A859'] });
        showToast('Receipt PNG generated locally!');
        handleSaveToHistory(true, undefined);
        recordSuccessfulSlipCreation(slipData.amount);
        recordAuditSlip(slipData, currentUser);
      } catch (fallbackErr) {
        console.error('Fallback generation also failed', fallbackErr);
        showToast('Failed to generate receipt completely. Please try again.');
      }
    } finally {`
);

fs.writeFileSync('src/App.tsx', content);
console.log('Regex replace done.');
