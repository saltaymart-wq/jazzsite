const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Fix adminSettings
code = code.replace(
  /const \[adminSettings, setAdminSettings\] = useState<AdminSettings>\(\(\) => \{\s+const saved = localStorage\.getItem\(ADMIN_SETTINGS_KEY\);/g,
  `const [adminSettings, setAdminSettings] = useState<AdminSettings>(() => {
    if (typeof window === 'undefined') return DEFAULT_ADMIN_SETTINGS;
    const saved = localStorage.getItem(ADMIN_SETTINGS_KEY);`
);

// 2. Fix usageStats
code = code.replace(
  /const \[usageStats, setUsageStats\] = useState<UserUsageStats>\(\(\) => \{\s+const today = new Date\(\)\.toISOString\(\)\.split\('T'\)\[0\];\s+const saved = localStorage\.getItem\(USAGE_STATS_KEY\);/g,
  `const [usageStats, setUsageStats] = useState<UserUsageStats>(() => {
    const today = new Date().toISOString().split('T')[0];
    if (typeof window === 'undefined') return { lastResetDate: today, slipsCreatedToday: 0 };
    const saved = localStorage.getItem(USAGE_STATS_KEY);`
);

// 3. Fix showWelcome
code = code.replace(
  /const \[showWelcome, setShowWelcome\] = useState<boolean>\(\(\) => \{\s+return !sessionStorage\.getItem\('saqib_welcome_shown'\);\s+\}\);/g,
  `const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('saqib_welcome_shown');
  });`
);

// 4. Fix slipData
code = code.replace(
  /const \[slipData, setSlipData\] = useState<SlipData>\(\(\) => \{\s+const saved = localStorage\.getItem\(STORAGE_KEY\);/g,
  `const [slipData, setSlipData] = useState<SlipData>(() => {
    if (typeof window === 'undefined') return { ...PRESETS.jazzcash.defaultData, id: 'slip-' + Date.now(), createdAt: Date.now(), provider: 'jazzcash' };
    const saved = localStorage.getItem(STORAGE_KEY);`
);

// 5. Fix history
code = code.replace(
  /const \[history, setHistory\] = useState<SlipData\[\]>\(\(\) => \{\s+const savedHistory = localStorage\.getItem\(HISTORY_KEY\);/g,
  `const [history, setHistory] = useState<SlipData[]>(() => {
    if (typeof window === 'undefined') return [];
    const savedHistory = localStorage.getItem(HISTORY_KEY);`
);

fs.writeFileSync('src/App.tsx', code);
console.log('App.tsx patched for SSR hydration issues.');
