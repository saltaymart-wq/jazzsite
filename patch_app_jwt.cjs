const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Need to import supabase to get the session token
// Wait, I need to check if supabase is imported in App.tsx!
if (!code.includes("import { supabase } from './lib/supabase'")) {
  code = code.replace(
    "import { getCurrentUser, saveCurrentUser, syncUserFromCloud } from './lib/authService';",
    "import { getCurrentUser, saveCurrentUser, syncUserFromCloud } from './lib/authService';\nimport { supabase } from './lib/supabase';"
  );
}

const fetchRegex = /const res = await fetch\('\/api\/generate-receipt', \{\s*method: 'POST',\s*headers: \{ 'Content-Type': 'application\/json' \},\s*body: JSON\.stringify\(\{ \s*slipData, \s*userId: currentUser\?\.email, \s*userPlan: currentUser\?\.plan \s*\}\)\s*\}\);/;

const replacement = `
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token;
        if (!token) throw new Error('Missing Auth Token - Guest mode falling back to local');

        const res = await fetch('/api/generate-receipt', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': \`Bearer \${token}\`
          },
          body: JSON.stringify({ slipData })
        });`;

if (code.match(fetchRegex)) {
  code = code.replace(fetchRegex, replacement);
  fs.writeFileSync('src/App.tsx', code);
  console.log('App.tsx updated to send JWT token');
} else {
  console.log('Regex did not match in App.tsx');
}
