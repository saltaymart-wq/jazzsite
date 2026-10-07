const fs = require('fs');

const files = [
  'src/app/actions/admin.ts',
  'src/app/api/admin/login/route.ts'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let code = fs.readFileSync(file, 'utf-8');
    code = code.replace(
      /process\.env\.NEXT_PUBLIC_APP_URL \|\| 'vj239f823hf9823f9823f9823f2398f23'/g,
      "process.env.SUPABASE_SERVICE_KEY || 'unsecure_fallback'"
    );
    fs.writeFileSync(file, code);
  }
});
console.log('Patched JWT_SECRET fallback to SUPABASE_SERVICE_KEY');
