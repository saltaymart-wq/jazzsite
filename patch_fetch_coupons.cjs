const fs = require('fs');

const file = 'src/app/actions/directAdminCoupons.ts';
let code = fs.readFileSync(file, 'utf-8');

// Add await verifyAdmin() to adminFetchCoupons
code = code.replace(
  /export async function adminFetchCoupons\(\) \{\n  \/\/ Anyone can fetch coupons[\s\S]*?const \{ data, error \} = await supabaseAdmin\.from/,
  "export async function adminFetchCoupons() {\n  await verifyAdmin();\n  const { data, error } = await supabaseAdmin.from"
);

fs.writeFileSync(file, code);
console.log('Secured adminFetchCoupons');
