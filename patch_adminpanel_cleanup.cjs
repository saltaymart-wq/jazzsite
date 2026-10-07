const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

// 1. Remove useState for auth stuff
code = code.replace(/const \[isAuthenticated, setIsAuthenticated\] = useState<boolean>[\s\S]*?'true'\) === 'true';\s*\}\);/, '');
code = code.replace(/const \[enteredPin, setEnteredPin\] = useState\(''\);/, '');
code = code.replace(/const \[pinError, setPinError\] = useState\(false\);/, '');
code = code.replace(/const \[showPin, setShowPin\] = useState\(false\);/, '');

// 2. Remove handleLogin
code = code.replace(/const handleLogin = async \(e: React\.FormEvent\) => \{[\s\S]*?setPinError\(true\);\s*\}\s*\};/m, '');

// 3. Remove SAQIB_PHOTO_SRC if not used anywhere else (it was used in the login form)
code = code.replace(/const SAQIB_PHOTO_SRC = "https:\/\/raw\.githubusercontent\.com\/techai342\/saqibrepricent\/master\/saqib\.jpg";/, '');

// 4. Update handleLogout to just dispatch an event or reload page since state is now in AdminGate
code = code.replace(/const handleLogout = \(\) => \{[\s\S]*?setEnteredPin\(''\);\s*\};/m, `const handleLogout = () => {
    sessionStorage.removeItem('saqib_admin_auth');
    window.location.reload();
  };`);

// 5. Remove the "if (!isAuthenticated) { ... return <Login Form> ... }"
const loginFormRegex = /\/\/ If Not Authenticated, show Security PIN Gate\s*if \(\!isAuthenticated\) \{[\s\S]*?Return to Studio\s*<\/button>\s*\)\}\s*<\/div>\s*<\/div>\s*<\/div>\s*\);\s*\}/m;
code = code.replace(loginFormRegex, '');

// 6. Fix "useEffect(() => { if (!isAuthenticated) return; ... })"
code = code.replace(/if \(\!isAuthenticated\) return;/g, '');

fs.writeFileSync('src/components/AdminPanel.tsx', code);
console.log('Cleaned up AdminPanel.tsx successfully');
