const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

// Add import
code = code.replace(
  "import { fetchAdminSettings, saveAdminSettings } from '../lib/adminService';",
  "import { fetchAdminSettings, saveAdminSettings } from '../lib/adminService';\nimport { verifyAdminLogin } from '../app/actions/adminLoginAction';"
);

// Replace handleLogin
const handleLoginRegex = /const handleLogin = \(e: React\.FormEvent\) => \{\s*e\.preventDefault\(\);\s*if \(enteredPin\.trim\(\) === settings\.adminPin \|\| enteredPin\.trim\(\) === 'saqib786'\) \{\s*setIsAuthenticated\(true\);\s*sessionStorage\.setItem\('saqib_admin_auth', 'true'\);\s*document\.cookie = `saqib_admin_pin=\$\{enteredPin\.trim\(\)\}; path=\/; max-age=86400`;\s*setPinError\(false\);\s*\} else \{\s*setPinError\(true\);\s*\}\s*\};/;

code = code.replace(
  handleLoginRegex,
  `const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoggingIn(true);
      const success = await verifyAdminLogin(enteredPin.trim());
      setIsLoggingIn(false);
      
      if (success) {
        setIsAuthenticated(true);
        sessionStorage.setItem('saqib_admin_auth', 'true');
        setPinError(false);
      } else {
        setPinError(true);
      }
    };`
);

// We need to add `isLoggingIn` state if it doesn't exist, wait, it exists!
// Let's verify `isLoggingIn` state exists in `AdminPanel.tsx`.
fs.writeFileSync('src/components/AdminPanel.tsx', code);
console.log('Patched AdminPanel.tsx for secure login');
