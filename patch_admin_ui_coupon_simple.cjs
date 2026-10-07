const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

const targetStr = `{isFree && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-300 font-bold text-[10px]">
                                FREE
                              </span>
                            )}
                          </td>`;

const replacement = `{isFree && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-300 font-bold text-[10px]">
                                FREE
                              </span>
                            )}
                            {u.redeemedCouponCode && (
                              <div className="mt-1">
                                <span className="inline-flex items-center text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                                  🎫 {u.redeemedCouponCode}
                                </span>
                              </div>
                            )}
                          </td>`;

if (code.includes(targetStr)) {
  code = code.replace(targetStr, replacement);
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Added redeemed coupon badge to AdminPanel successfully');
} else {
  console.log('Target string not found in AdminPanel.tsx');
}
