const puppeteer = require('puppeteer-core');

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

  console.log('Navigating to https://saqibrepricent.vercel.app...');
  try {
    await page.goto('https://saqibrepricent.vercel.app', { waitUntil: 'networkidle0' });
    console.log('Page loaded.');
  } catch (err) {
    console.error('Failed to load:', err);
  }

  await browser.close();
  process.exit(0);
})();
