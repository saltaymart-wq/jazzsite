const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

const upgradeBtn = `
                  {currentUser.plan !== 'premium' && onOpenUpgrade && (
                    <button
                      type="button"
                      onClick={onOpenUpgrade}
                      className="hidden sm:block px-2 py-1 mx-0.5 text-[9px] font-black rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm hover:from-amber-500 hover:to-orange-600 transition-colors cursor-pointer"
                    >
                      UPGRADE
                    </button>
                  )}
                  <button`;

code = code.replace(
  /                  <button\s+type="button"\s+onClick=\{onLogout\}/,
  upgradeBtn + '\n                    type="button"\n                    onClick={onLogout}'
);

fs.writeFileSync('src/components/Navbar.tsx', code);
console.log('Restored UPGRADE button');
