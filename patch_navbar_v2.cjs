const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

// 1. Hide "Receipt Engine" on mobile
code = code.replace(
  /<span className="text-\[9px\] font-semibold text-\[\#8A8183\] tracking-wide uppercase">\s*Receipt Engine\s*<\/span>/,
  `<span className="hidden sm:block text-[9px] font-semibold text-[#8A8183] tracking-wide uppercase">
                Receipt Engine
              </span>`
);

// 2. Hide Coupon button on mobile (top bar)
code = code.replace(
  /className="inline-flex items-center gap-1 px-2\.5 sm:px-3 py-1\.5 rounded-xl bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-900 font-extrabold text-xs transition-all cursor-pointer active:scale-95"/,
  `className="hidden sm:inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-900 font-extrabold text-xs transition-all cursor-pointer active:scale-95"`
);

// 3. User Badge Tweaks (Top bar)
code = code.replace(
  /<span className="truncate max-w-\[70px\] sm:max-w-\[100px\]">\{currentUser\.username\}<\/span>/,
  `<span className="truncate max-w-[50px] sm:max-w-[100px]">{currentUser.username}</span>`
);
code = code.replace(
  /<span className="text-\[9px\] text-gray-400 font-mono">\{currentUser\.customId\}<\/span>/,
  `<span className="hidden sm:block text-[9px] text-gray-400 font-mono">{currentUser.customId}</span>`
);
code = code.replace(
  /className="px-2 py-1 mx-1 text-\[9px\] font-black rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm hover:from-amber-500 hover:to-orange-600 transition-colors cursor-pointer"/,
  `className="px-2 py-1 mx-0.5 text-[9px] font-black rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm hover:from-amber-500 hover:to-orange-600 transition-colors cursor-pointer"`
);
code = code.replace(
  /className="p-1 hover:bg-gray-200 rounded-lg text-gray-500 hover:text-black cursor-pointer transition-colors"/,
  `className="hidden sm:block p-1 hover:bg-gray-200 rounded-lg text-gray-500 hover:text-black cursor-pointer transition-colors"`
);

// 4. PNG button text hide on mobile
code = code.replace(
  /className="flex items-center gap-1\.5 px-3 py-1\.5 text-xs font-extrabold text-white bg-\[\#84142D\] hover:bg-\[\#681023\] rounded-xl transition-all shadow-xs cursor-pointer active:scale-95"/,
  `className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-extrabold text-white bg-[#84142D] hover:bg-[#681023] rounded-xl transition-all shadow-xs cursor-pointer active:scale-95"`
);
code = code.replace(
  /<span>PNG<\/span>/,
  `<span className="hidden sm:inline">PNG</span>`
);

// 5. Add Logout & Coupon to Mobile Menu Dropdown
// We will insert right before the WhatsApp button that has className="inline-flex...
code = code.replace(
  /<a\s+href=\{WHATSAPP_CHANNEL_URL\}\s+target="_blank"\s+rel="noopener noreferrer"\s+className="inline-flex items-center gap-1\.5 px-3 py-1\.5 rounded-lg bg-\[\#E7F8EE\] text-\[\#075E54\] font-bold"\s+>/,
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
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E7F8EE] text-[#075E54] font-bold"
            >`
);

// Admin View X button
code = code.replace(
  /className="ml-1 text-gray-400 hover:text-white"\s*>\s*✕\s*<\/button>/,
  `className="ml-1 text-gray-400 hover:text-white">
                  <X className="w-3 h-3" />
                </button>`
);

fs.writeFileSync('src/components/Navbar.tsx', code);
console.log('Patch complete.');
