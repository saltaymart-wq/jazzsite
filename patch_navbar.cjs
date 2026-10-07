const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

// 1. In Mobile Menu, let's add Logout button right before WhatsApp.
code = code.replace(
  /<a\s+href=\{WHATSAPP_CHANNEL_URL\}/,
  `{currentUser && (
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 font-bold sm:hidden"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            )}
            
            {onOpenRedeemCoupon && (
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

            <a
              href={WHATSAPP_CHANNEL_URL}`
);

// 2. Hide User Account Custom ID completely on small screens
code = code.replace(
  /<span className="hidden sm:block text-\[9px\] text-gray-400 font-mono">\{currentUser\.customId\}<\/span>/,
  `<span className="hidden sm:block text-[9px] text-gray-400 font-mono">{currentUser.customId}</span>`
); // already done this in last replace call, just verifying

fs.writeFileSync('src/components/Navbar.tsx', code);
console.log('Done');
