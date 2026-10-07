const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Insert the mounted state right after the component declaration
const targetDecl = `export default function App() {
  const [activeTab, setActiveTab] = useState<'studio' | 'templates' | 'history' | 'settings' | 'admin'>(() => {`;

const replacementDecl = `export default function App() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const [activeTab, setActiveTab] = useState<'studio' | 'templates' | 'history' | 'settings' | 'admin'>(() => {`;

code = code.replace(targetDecl, replacementDecl);

// Insert the if (!mounted) check right before the main return
const targetReturn = `return (
    <div className="min-h-screen bg-[#FFF8F8] text-[#1E1B1C] flex flex-col font-sans antialiased pb-20 lg:pb-0 overflow-x-hidden w-full relative">`;

const replacementReturn = `if (!mounted) {
    return (
      <div className="min-h-screen bg-[#FFF8F8] flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 rounded-full border-4 border-[#84142D]/20 border-t-[#84142D] animate-spin"></div>
        <span className="text-[#84142D] font-bold animate-pulse text-sm">Loading SaqibStudio...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F8] text-[#1E1B1C] flex flex-col font-sans antialiased pb-20 lg:pb-0 overflow-x-hidden w-full relative">`;

code = code.replace(targetReturn, replacementReturn);

fs.writeFileSync('src/App.tsx', code);
console.log('App.tsx patched with mounted check to prevent Hydration Errors.');
