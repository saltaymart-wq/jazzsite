const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

// 1. Hide the UPGRADE button in the top bar on mobile
code = code.replace(
  /className="px-2 py-1 mx-0\.5 text-\[9px\] font-black rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm hover:from-amber-500 hover:to-orange-600 transition-colors cursor-pointer"/,
  `className="hidden sm:block px-2 py-1 mx-0.5 text-[9px] font-black rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm hover:from-amber-500 hover:to-orange-600 transition-colors cursor-pointer"`
);

// 2. Add UPGRADE button to the Mobile Menu Dropdown
code = code.replace(
  /\{onOpenRedeemCoupon && \(\s*<button\s*onClick=\{[^}]+\}\s*className="inline-flex items-center gap-1\.5 px-3 py-1\.5 rounded-lg bg-amber-50 text-amber-700 font-bold sm:hidden"\s*>\s*<Ticket className="w-3\.5 h-3\.5" \/>\s*<span>Coupon<\/span>\s*<\/button>\s*\)\}/,
  `{onOpenRedeemCoupon && (
              <button
                onClick={() => {
                  onOpenRedeemCoupon();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 font-bold sm:hidden"
              >
                <Ticket className="w-3.5 h-3.5" />
                <span>Coupon</span>
              </button>
            )}
            
            {currentUser && currentUser.plan !== 'premium' && onOpenUpgrade && (
              <button
                onClick={() => {
                  onOpenUpgrade();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold sm:hidden"
              >
                <Crown className="w-3.5 h-3.5" />
                <span>Upgrade</span>
              </button>
            )}`
);

fs.writeFileSync('src/components/Navbar.tsx', code);
console.log('Mobile menu upgraded.');
