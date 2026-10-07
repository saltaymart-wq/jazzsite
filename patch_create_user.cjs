const fs = require('fs');
let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

code = code.replace(
  /const \{ serverCreateUser \} = await import\('\.\.\/app\/actions\/admin'\);\s*await serverCreateUser\(pin, \{\s*id: newUser\.id,\s*custom_id: newUser\.customId,\s*email: newUser\.email,\s*username: newUser\.username,\s*plan: newUser\.plan,\s*created_at: newUser\.createdAt,\s*expires_at: newUser\.expiresAt,\s*slips_created_today: 0,\s*total_slips_created: 0,\s*\}\);/,
  `await directAdminCreateUser({
          id: newUser.id,
          custom_id: newUser.customId,
          email: newUser.email,
          username: newUser.username,
          plan: newUser.plan,
          created_at: newUser.createdAt,
          expires_at: newUser.expiresAt,
          slips_created_today: 0,
          total_slips_created: 0,
        });`
);

fs.writeFileSync('src/lib/adminService.ts', code);
console.log('Fixed adminCreateUser');
