const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

code = code.replace(
  /<a\s+href=\{WHATSAPP_CHANNEL_URL\}\s+target="_blank"\s+rel="noopener noreferrer"\s+className="inline-flex items-center gap-1\.5 px-3 py-1\.5 rounded-lg bg-\[\#E7F8EE\] text-\[\#075E54\] font-bold"\s*>/g,
  `{currentUser?.plan !== 'premium' && onOpenUpgrade && (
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
            )}

            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E7F8EE] text-[#075E54] font-bold"
            >`
);

fs.writeFileSync('src/components/Navbar.tsx', code);
console.log('Mobile menu patched via regex');
