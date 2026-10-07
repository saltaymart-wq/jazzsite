const fs = require('fs');

let code = fs.readFileSync('src/components/AdminPanel.tsx', 'utf-8');

code = code.replace(
  "import React, { useState, useEffect } from 'react';",
  "import React, { useState, useEffect } from 'react';\nimport { verifyAdminLogin } from '../app/actions/adminLoginAction';"
);

fs.writeFileSync('src/components/AdminPanel.tsx', code);
console.log('Added import to AdminPanel');
