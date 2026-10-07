const fs = require('fs');

let code = fs.readFileSync('src/utils/exportUtils.ts', 'utf-8');

// Remove static imports
code = code.replace("import { toPng, toBlob } from 'html-to-image';", "");
code = code.replace("import { jsPDF } from 'jspdf';", "");

// Replace `toPng(element, options)` with `(await import('html-to-image')).toPng(element, options)`
code = code.replace(/toPng\(element, options\)/g, "(await import('html-to-image')).toPng(element, options)");
code = code.replace(/toBlob\(element, options\)/g, "(await import('html-to-image')).toBlob(element, options)");
code = code.replace(/new jsPDF\(/g, "new (await import('jspdf')).jsPDF(");

fs.writeFileSync('src/utils/exportUtils.ts', code);
console.log('exportUtils dynamically imports libraries');
