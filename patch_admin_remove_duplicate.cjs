const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

const regex = /\{u\.redeemedCouponCode && \(\s*<div className="mt-1\.5">\s*<span className="inline-flex items-center text-\[9px\] font-extrabold text-emerald-800 bg-emerald-100 px-1\.5 py-0\.5 rounded border border-emerald-300 uppercase tracking-wider" title="Redeemed Coupon">\s*🎫 \{u\.redeemedCouponCode\}\s*<\/span>\s*<\/div>\s*\)\}/m;

if (code.match(regex)) {
  code = code.replace(regex, '');
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Removed duplicate coupon badge');
} else {
  console.log('Regex did not match duplicate badge');
}
