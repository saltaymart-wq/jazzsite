const fs = require('fs');

// 1. AuthModal.tsx
let authModal = fs.readFileSync('src/components/AuthModal.tsx', 'utf-8');
authModal = authModal.replace(/<span className="text-\[10px\] font-bold px-2 py-0\.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">\s*Supabase Auth\s*<\/span>/, '');
fs.writeFileSync('src/components/AuthModal.tsx', authModal);

// 2. AdminPanel.tsx
let adminPanel = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');
adminPanel = adminPanel.replace(/placeholder="Enter PIN \(Default: saqib786\)"/g, 'placeholder="Enter PIN"');
adminPanel = adminPanel.replace(/Incorrect Admin PIN\. Default is &quot;saqib786&quot;\./g, 'Incorrect Admin PIN.');
adminPanel = adminPanel.replace(/Generate 4-Digit Pro codes \(15 slips\/day\), 5-Digit Premium codes \(unlimited\)/g, 'Generate Pro codes (15 slips/day), Premium codes (unlimited)');
adminPanel = adminPanel.replace(/\+ 4-Digit Pro Code/g, '+ Pro Code');
adminPanel = adminPanel.replace(/\+ 5-Digit Premium Code/g, '+ Premium Code');
adminPanel = adminPanel.replace(/Pro 4-Digit \(/g, 'Pro (');
adminPanel = adminPanel.replace(/Premium 5-Digit \(/g, 'Premium (');
adminPanel = adminPanel.replace(/PRO \(4-DIGIT\)/g, 'PRO');
adminPanel = adminPanel.replace(/PREMIUM \(5-DIGIT\)/g, 'PREMIUM');
adminPanel = adminPanel.replace(/Pro \(4-Digit\)/g, 'Pro');
adminPanel = adminPanel.replace(/Premium \(5-Digit\)/g, 'Premium');
fs.writeFileSync('src/components/AdminPanel.tsx', adminPanel);

// 3. RedeemCouponModal.tsx
let couponModal = fs.readFileSync('src/components/RedeemCouponModal.tsx', 'utf-8');
couponModal = couponModal.replace(/<span>💡 Pro: 4-digit code \| Premium: 5-digit code \| Custom: alphanumeric<\/span>/g, '<span>💡 Enter your access code below</span>');
couponModal = couponModal.replace(/4-Digit Pro/g, 'Pro Plan');
couponModal = couponModal.replace(/5-Digit Prem/g, 'Premium Plan');
fs.writeFileSync('src/components/RedeemCouponModal.tsx', couponModal);

console.log('UI cleanup completed.');
