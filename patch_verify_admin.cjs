const fs = require('fs');

const files = [
  'src/app/actions/directAdminSystem.ts',
  'src/app/actions/directAdminCoupons.ts'
];

files.forEach(file => {
  let code = fs.readFileSync(file, 'utf-8');
  
  // Replace the weak verifyAdmin function
  const regex = /async function verifyAdmin\(\) \{[\s\S]*?throw new Error\('Unauthorized: Invalid admin PIN'\);\n  \}\n\}/;
  
  const secureVerify = `async function verifyAdmin() {
  const cookieStore = await cookies();
  const pin = cookieStore.get('saqib_admin_pin')?.value;
  
  if (!pin) {
    throw new Error('Unauthorized: No admin PIN provided');
  }

  // Check against DB settings
  const { data } = await supabaseAdmin.from('admin_settings').select('admin_pin').single();
  const validPin = data?.admin_pin;

  // We MUST have a valid PIN in DB to compare against.
  if (!validPin || pin !== validPin) {
    throw new Error('Unauthorized: Invalid admin PIN');
  }
}`;

  code = code.replace(regex, secureVerify);
  fs.writeFileSync(file, code);
});

console.log('Secured verifyAdmin in server actions');
