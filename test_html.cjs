const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const page = await browser.newPage();
  
  try {
    await page.goto('https://saqibrepricent.vercel.app', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 3000));
    const html = await page.evaluate(() => document.body.innerHTML);
    console.log('BODY HTML:');
    console.log(html.substring(0, 1500));
  } catch (err) {
    console.error('Error:', err);
  }

  await browser.close();
  process.exit(0);
})();
