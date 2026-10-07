const fs = require('fs');

let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

// Add imports
code = code.replace(
  "import { supabase } from './supabase';",
  "import { supabase } from './supabase';\nimport { adminFetchUsers, adminUpdateUserPlan as directAdminUpdateUserPlan, adminCreateUser as directAdminCreateUser, adminDeleteUser as directAdminDeleteUser, adminFetchAuditLogs, adminSaveSettings } from '../app/actions/directAdminSystem';"
);

// Replace saveAdminSettings
code = code.replace(
  /const \{ serverUpdateAdminSettings \} = await import\('\.\.\/app\/actions\/admin'\);\s*await serverUpdateAdminSettings\(pin, fullPayload\);/,
  "await adminSaveSettings(fullPayload);"
);

// Replace fetchAllUsers
code = code.replace(
  /const \{ data, error \} = await supabase\s*\.from\('profiles'\)\s*\.select\('\*'\)\s*\.order\('created_at', \{ ascending: false \}\);/,
  "const { data, error } = await adminFetchUsers();"
);

// Replace adminUpdateUserPlan
code = code.replace(
  /const \{ serverUpdateUserPlan \} = await import\('\.\.\/app\/actions\/admin'\);\s*await serverUpdateUserPlan\(pin, userId, newPlan, customDailyLimit\);/,
  "await directAdminUpdateUserPlan(userId, newPlan, customDailyLimit);"
);

// Replace adminDeleteUser
code = code.replace(
  /const \{ serverDeleteUser \} = await import\('\.\.\/app\/actions\/admin'\);\s*await serverDeleteUser\(pin, userId\);/,
  "await directAdminDeleteUser(userId);"
);

// Replace adminCreateUser
code = code.replace(
  /const \{ serverCreateUser \} = await import\('\.\.\/app\/actions\/admin'\);\s*await serverCreateUser\(pin, fullPayload\);/,
  "await directAdminCreateUser(fullPayload);"
);

// Replace fetchAuditLogs
code = code.replace(
  /const \{ data, error \} = await supabase\s*\.from\('audit_slips'\)\s*\.select\('\*'\)\s*\.order\('created_at', \{ ascending: false \}\)\s*\.limit\(100\);/,
  "const { data, error } = await adminFetchAuditLogs();"
);

fs.writeFileSync('src/lib/adminService.ts', code);
console.log('Patched adminService.ts');
