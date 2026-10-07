const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

// The line is: CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
const target = 'CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);';
const replacement = 'CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid()::text = id);';

if (code.includes(target)) {
  code = code.replace(target, replacement);
  fs.writeFileSync('src/components/AdminPanel.tsx', code);
  console.log('Fixed UUID to TEXT cast in AdminPanel.tsx');
} else {
  console.log('Could not find policy in AdminPanel.tsx to fix');
}
