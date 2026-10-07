const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

const regex = /\{isFree && \([\s\S]*?FREE\s*<\/span>\s*\)\}\s*<\/td>/m;

const replacement = `{isFree && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-300 font-bold text-[10px]">
                                FREE
                              </span>
                            )}
                            {u.redeemedCouponCode && (
                              <div className="mt-1.5">
                                <span className="inline-flex items-center text-[9px] font-extrabold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded border border-emerald-300 uppercase tracking-wider" title="Redeemed Coupon">
                                  🎫 {u.redeemedCouponCode}
                                </span>
                              </div>
                            )}
                          </td>`;

if (code.match(regex)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Badge appended successfully');
} else {
  console.log('Regex did not match');
}
