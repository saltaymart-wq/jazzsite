const fs = require('fs');

let code = fs.readFileSync('src/lib/authService.ts', 'utf-8');

const regex = /\/\/ Local\/synced user match\s*const found = users\.find\([\s\S]*?saveCurrentUser\(found\);\s*return \{ user: found, error: null \};/g;

const replacement = `// No local fallback allowed for security. Supabase must validate the password.
  return { user: null, error: 'Invalid email or password.' };`;

if (code.match(regex)) {
  code = code.replace(regex, replacement);
  fs.writeFileSync('src/lib/authService.ts', code);
  console.log('Fixed local auth bypass in loginUser');
} else {
  console.log('Regex did not match');
}
