const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  /export default function App\(\) \{/,
  `export default function App() {\n  const [mounted, setMounted] = useState(false);\n  useEffect(() => { setMounted(true); }, []);\n`
);

code = code.replace(
  /return \(\s*<div className="min-h-screen bg-\[\#FFF8F8\] text-\[\#1E1B1C\] flex flex-col font-sans antialiased pb-20 lg:pb-0 overflow-x-hidden w-full relative">/,
  `if (!mounted) {\n    return (\n      <div className="min-h-screen bg-[#FFF8F8] flex flex-col items-center justify-center gap-4">\n        <div className="w-16 h-16 rounded-full border-4 border-[#84142D]/20 border-t-[#84142D] animate-spin"></div>\n        <span className="text-[#84142D] font-bold animate-pulse text-sm">Loading SaqibStudio...</span>\n      </div>\n    );\n  }\n\n  return (\n    <div className="min-h-screen bg-[#FFF8F8] text-[#1E1B1C] flex flex-col font-sans antialiased pb-20 lg:pb-0 overflow-x-hidden w-full relative">`
);

fs.writeFileSync('src/App.tsx', code);
console.log('App.tsx patched again.');
