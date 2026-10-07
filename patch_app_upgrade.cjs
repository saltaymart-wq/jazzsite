const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const regex = /\{currentUser\.plan === 'free' && \(\s*<button\s*type="button"\s*onClick=\{\(\) => setShowRedeemCouponModal\(true\)\}\s*className="text-\[11px\] font-extrabold text-\[#84142D\] hover:underline cursor-pointer flex items-center gap-1"\s*>\s*<Ticket className="w-3 h-3 text-\[#84142D\]" \/>\s*<span>Redeem Coupon \/ Upgrade<\/span>\s*<\/button>\s*\)\}/;

const replacement = `{currentUser.plan !== 'premium' && (
                    <button
                      type="button"
                      onClick={() => setShowUpgradeModal(true)}
                      className="text-[11px] font-extrabold text-[#84142D] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <Crown className="w-3 h-3 text-[#84142D]" />
                      <span>Upgrade Plan / Coupon</span>
                    </button>
                  )}`;

if (regex.test(code)) {
  code = code.replace(regex, replacement);
  // Add Crown import if not present
  if (!code.includes('Crown')) {
    code = code.replace(/Ticket,/, 'Ticket, Crown,');
  }
  fs.writeFileSync('src/App.tsx', code);
  console.log('Fixed Upgrade button in App.tsx');
} else {
  console.log('Regex did not match');
}
