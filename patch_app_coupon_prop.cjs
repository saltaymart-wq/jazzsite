const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  /onClose=\{\(\) => setShowUpgradeModal\(false\)\}\s*\/>/,
  `onClose={() => setShowUpgradeModal(false)}
            onOpenCoupon={() => {
              setShowUpgradeModal(false);
              setShowRedeemCouponModal(true);
            }}
          />`
);

fs.writeFileSync('src/App.tsx', code);
console.log('Modified App.tsx to pass onOpenCoupon');
