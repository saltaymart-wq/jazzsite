const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

const regex = /\{\/\* Active Plan \*\/\}\s*<td className="py-3 px-3">\s*\{isPremium && \([\s\S]*?\{\/\* Daily Slips Quota \*\/\}/m;

const replacement = `{/* Active Plan */}
                          <td className="py-3 px-3">
                            <div className="flex flex-col gap-1 items-start">
                              {isPremium && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300 font-extrabold text-[10px]">
                                  <Crown className="w-3 h-3 text-amber-600" />
                                  PREMIUM
                                </span>
                              )}
                              {isPro && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-300 font-extrabold text-[10px]">
                                  <Zap className="w-3 h-3 text-blue-600" />
                                  PRO
                                </span>
                              )}
                              {isCustom && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 font-extrabold text-[10px]">
                                  <Sliders className="w-3 h-3 text-emerald-600" />
                                  CUSTOM
                                </span>
                              )}
                              {isFree && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-300 font-bold text-[10px]">
                                  FREE
                                </span>
                              )}
                              {u.redeemedCouponCode && (
                                <span className="text-[9px] font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200 truncate max-w-[100px]" title="Used Coupon Code">
                                  🎟️ {u.redeemedCouponCode}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Daily Slips Quota */}`;

if (code.match(regex)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Added redeemed coupon badge to AdminPanel');
} else {
  console.log('Regex did not match for Active Plan column');
}
