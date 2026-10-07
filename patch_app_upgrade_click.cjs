const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  /<button\s+type="button"\s+onClick=\{\(\) => setShowRedeemCouponModal\(true\)\}\s+className="text-\[11px\] font-extrabold text-\[#84142D\] hover:underline cursor-pointer flex items-center gap-1"\s*>\s*<Crown className="w-3 h-3 text-\[#84142D\]" \/>\s*<span>Upgrade Plan \/ Coupon<\/span>\s*<\/button>/,
  `<button
                      type="button"
                      onClick={() => setShowUpgradeModal(true)}
                      className="text-[11px] font-extrabold text-[#84142D] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <Crown className="w-3 h-3 text-[#84142D]" />
                      <span>Upgrade Plan / Coupon</span>
                    </button>`
);

fs.writeFileSync('src/App.tsx', code);
console.log('Fixed button to open Upgrade Modal');
