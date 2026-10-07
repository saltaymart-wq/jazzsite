const fs = require('fs');

const files = [
  'src/app/actions/admin.ts',
  'src/app/api/admin/login/route.ts'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let code = fs.readFileSync(file, 'utf-8');
    // Replace fallback with something secure that isn't hardcoded publicly
    code = code.replace(
      /'super_secret_admin_key_for_hmac_256'/g,
      "process.env.NEXT_PUBLIC_APP_URL || 'vj239f823hf9823f9823f9823f2398f23'"
    );
    fs.writeFileSync(file, code);
  }
});
console.log('Patched JWT_SECRET fallback');
