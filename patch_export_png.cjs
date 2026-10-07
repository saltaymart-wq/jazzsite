const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const fullExportPngRegex = /const handleExportPng = async \(\) => \{[\s\S]*?setIsExporting\(true\);/m;

const replacement = `const handleExportPng = async () => {
    if (!slipRef.current) return;

    // 1. Server-side Quota Check for Logged in user
    if (currentUser) {
      try {
        const { incrementQuotaAction } = await import('./app/actions/incrementQuota');
        const quotaRes = await incrementQuotaAction(currentUser.id);
        if (!quotaRes.success) {
          showToast('⚠️ ' + quotaRes.message);
          return;
        }
      } catch (err) {
        console.error('Server quota check failed', err);
      }
    } else {
      // Guest demo user fallback
      const guestLimit = adminSettings.freeTierDailyLimit === 0 ? 4 : (adminSettings.freeTierDailyLimit || 3);
      if (usageStats.slipsCreatedToday >= guestLimit) {
        showToast(\`⚠️ Daily Demo Limit Reached (\${guestLimit} demo prints/day). Please sign in or redeem a coupon code to create receipts!\`);
        return;
      }
    }

    setIsExporting(true);`;

if (code.match(fullExportPngRegex)) {
  code = code.replace(fullExportPngRegex, replacement);
  fs.writeFileSync('src/App.tsx', code);
  console.log('Fixed handleExportPng syntax properly');
} else {
  console.log('Regex did not match full handleExportPng');
}
