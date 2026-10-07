const fs = require('fs');

let code = fs.readFileSync('src/app/actions/incrementQuota.ts', 'utf-8');

code = code.replace(
  /if \(error \|\| \!profile\) \{\s*return \{ success: false, message: 'User not found in database\.' \};\s*\}/,
  "if (error || !profile) {\n      return { success: false, message: 'DB Error: ' + (error?.message || 'User not found') };\n    }"
);

fs.writeFileSync('src/app/actions/incrementQuota.ts', code);
console.log('Fixed error message in incrementQuota');
