const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const regex = /\/\/ 1\. Quota Check for Logged in user or Guest\s*if \(currentUser\) \{[\s\S]*?\}\s*\} else \{/m;

const replacement = `// 1. Quota Check for Logged in user or Guest
      if (currentUser) {
        try {
          const { incrementQuotaAction } = await import('./app/actions/incrementQuota');
          const quotaRes = await incrementQuotaAction(currentUser.id);
          if (!quotaRes.success) {
            showToast('⚠️ ' + quotaRes.message);
            setIsExporting(false);
            return;
          }
        } catch (err) {
          console.error('Server quota check failed', err);
        }
      } else {`;

if (code.match(regex)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('src/App.tsx', code);
  console.log('Patched handleExportPng quota check');
} else {
  console.log('Regex did not match handleExportPng');
}
