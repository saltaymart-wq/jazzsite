const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  /onClick=\{\(\) => setShowUpgradeModal\(true\)\}/,
  "onClick={() => setShowRedeemCouponModal(true)}"
);

fs.writeFileSync('src/App.tsx', code);
console.log('Restored redeem modal click');
