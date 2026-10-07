const fs = require('fs');

let code = fs.readFileSync('src/lib/authService.ts', 'utf-8');

// Replace the try/catch block for supabase.from('profiles').insert
const insertRegex = /try \{\s*await supabase\.from\('profiles'\)\.insert\(\[\s*\{\s*id: newUser\.id,\s*custom_id: newUser\.customId,\s*email: newUser\.email,\s*username: newUser\.username,\s*plan: newUser\.plan,\s*created_at: newUser\.createdAt,\s*\},\s*\]\);\s*\} catch \(e\) \{\}/;

const replacement = `try {
    const { syncNewUserAction } = await import('../app/actions/syncNewUser');
    await syncNewUserAction(newUser.id, newUser.customId, newUser.email, newUser.username);
  } catch (e) {}`;

if (code.match(insertRegex)) {
  code = code.replace(insertRegex, replacement);
  fs.writeFileSync('src/lib/authService.ts', code);
  console.log('Patched authService.ts to use syncNewUserAction');
} else {
  console.log('Regex did not match in authService.ts');
}
