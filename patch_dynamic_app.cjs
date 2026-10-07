const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace static component imports with dynamic imports
const importsToRemove = [
  "import { TemplatesView } from './components/TemplatesView';",
  "import { HistoryView } from './components/HistoryView';",
  "import { ExportSettingsView } from './components/ExportSettingsView';",
  "import { AdminPanel } from './components/AdminPanel';",
  "import { AuthModal } from './components/AuthModal';",
  "import { RedeemCouponModal } from './components/RedeemCouponModal';",
  "import { UpgradeModal } from './components/UpgradeModal';",
  "import { FeatureCallouts, Footer } from './components/FeatureCallouts';",
];

for (const imp of importsToRemove) {
  code = code.replace(imp, '');
}

const dynamicImports = `
import dynamic from 'next/dynamic';

const TemplatesView = dynamic(() => import('./components/TemplatesView').then(mod => mod.TemplatesView), { ssr: false });
const HistoryView = dynamic(() => import('./components/HistoryView').then(mod => mod.HistoryView), { ssr: false });
const ExportSettingsView = dynamic(() => import('./components/ExportSettingsView').then(mod => mod.ExportSettingsView), { ssr: false });
const AdminPanel = dynamic(() => import('./components/AdminPanel').then(mod => mod.AdminPanel), { ssr: false });
const AuthModal = dynamic(() => import('./components/AuthModal').then(mod => mod.AuthModal), { ssr: false });
const RedeemCouponModal = dynamic(() => import('./components/RedeemCouponModal').then(mod => mod.RedeemCouponModal), { ssr: false });
const UpgradeModal = dynamic(() => import('./components/UpgradeModal').then(mod => mod.UpgradeModal), { ssr: false });
const FeatureCallouts = dynamic(() => import('./components/FeatureCallouts').then(mod => mod.FeatureCallouts), { ssr: false });
const Footer = dynamic(() => import('./components/FeatureCallouts').then(mod => mod.Footer), { ssr: false });
`;

// Insert dynamic imports after SlipCanvas import
code = code.replace("import { SlipCanvas } from './components/SlipCanvas';", "import { SlipCanvas } from './components/SlipCanvas';\n" + dynamicImports);

// Let's also fix exportUtils. We can dynamically import its functions inside the handlers, but actually `exportUtils` is already fine if we just lazy load html2canvas in exportUtils!
fs.writeFileSync('src/App.tsx', code);
console.log('App.tsx dynamic imports applied.');
