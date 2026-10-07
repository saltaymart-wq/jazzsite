const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

const target = `{currentUser.plan !== 'premium' && onOpenUpgrade && (
                  <button
                    type="button"
                    onClick={onOpenUpgrade}
                    className="hidden sm:block px-2 py-1 mx-0.5 text-[9px] font-black rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm hover:from-amber-500 hover:to-orange-600 transition-colors cursor-pointer"
                  >
                    UPGRADE
                  </button>
                )}`;

code = code.replace(target, '');
fs.writeFileSync('src/components/Navbar.tsx', code);
console.log('Removed UPGRADE button from top bar completely');
