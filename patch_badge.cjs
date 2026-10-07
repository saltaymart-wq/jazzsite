const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

// 1. Add CUSTOM badge logic
code = code.replace(
  /\) : currentUser\.plan === 'pro' \? \(\s*<span className="text-\[9px\] font-black px-1\.5 py-0\.2 rounded-full bg-blue-100 text-blue-900 border border-blue-300">PRO<\/span>\s*\) : \(/,
  `) : currentUser.plan === 'pro' ? (
                      <span className="text-[9px] font-black px-1.5 py-0.2 rounded-full bg-blue-100 text-blue-900 border border-blue-300">PRO</span>
                    ) : currentUser.plan === 'custom' ? (
                      <span className="text-[9px] font-black px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">CUSTOM</span>
                    ) : (`
);

// 2. Change Upgrade Button visibility from 'free' to anything not 'premium'
code = code.replace(
  /\{currentUser\.plan === 'free' && onOpenUpgrade && \(/,
  `{currentUser.plan !== 'premium' && onOpenUpgrade && (`
);

fs.writeFileSync('src/components/Navbar.tsx', code);
console.log('Fixed Navbar.tsx');
