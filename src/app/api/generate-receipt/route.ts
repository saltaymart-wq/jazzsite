import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import ImageKit from 'imagekit';
import { supabaseAdmin } from '../../../lib/supabase-server';

// Initialize ImageKit
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY || 'dummy_public_key',
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY || 'dummy_private_key',
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT || 'https://ik.imagekit.io/dummy',
});

// Configure Chromium path for Vercel Serverless
const getBrowser = async () => {
  const isLocal = process.env.NODE_ENV === 'development';
  const executablePath = isLocal ? undefined : await chromium.executablePath();
  
  return puppeteer.launch({
    args: chromium.args,
    executablePath,
    headless: true,
  });
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { slipData, userId, userPlan } = body;

    const host = req.headers.get('host') || 'localhost:3000';
    const protocol = host.includes('localhost') ? 'http' : 'https';
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || `${protocol}://${host}`;
    
    const encodedData = Buffer.from(JSON.stringify(slipData)).toString('base64');
    
    // Add Secret Token to prevent public access
    const renderToken = process.env.RENDER_SECRET_TOKEN || 'secure_render_84f93a2c';
    const renderUrl = `${appUrl}/render-slip?data=${encodedData}&token=${renderToken}`;

    // 2. Launch Puppeteer
    const browser = await getBrowser();
    
    const page = await browser.newPage();
    await page.setViewport({ width: 600, height: 1200, deviceScaleFactor: 2 });
    
    // 3. Visit the hidden render page
    await page.goto(renderUrl, { waitUntil: 'networkidle0' });
    
    // 4. Find the slip container and take a screenshot
    const slipElement = await page.$('#slip-render-container');
    if (!slipElement) {
      await browser.close();
      return NextResponse.json({ error: 'Failed to render slip on backend' }, { status: 500 });
    }

    const screenshotData = await slipElement.screenshot({ type: 'jpeg', quality: 90 });
    const imageBuffer = Buffer.from(screenshotData);
    await browser.close();

    // 5. Upload to ImageKit
    const uploadResponse: any = await imagekit.upload({
      file: imageBuffer,
      fileName: `receipt_${slipData.tid || Date.now()}.jpg`,
      folder: '/receipts',
      tags: [userPlan || 'free', userId || 'guest']
    });

    // 6. Save to Supabase Audit Logs
    const auditId = 'log-' + Date.now();
    await supabaseAdmin.from('audit_slips').insert([{
      id: auditId,
      tid: slipData.tid,
      provider: slipData.provider,
      amount: slipData.amount,
      sender_name: slipData.senderName,
      receiver_name: slipData.recipientName,
      user_email: userId || 'Guest',
      user_plan: userPlan || 'guest',
      image_url: uploadResponse.url, 
      created_at: new Date().toISOString(),
    }]);

    // 7. Return the ImageKit URL to the frontend
    return NextResponse.json({ 
      success: true, 
      imageUrl: uploadResponse.url,
      fileId: uploadResponse.fileId
    });

  } catch (error: any) {
    console.error('Backend Receipt Generation Error:', error.message || error);
    if (error.stack) console.error(error.stack);
    return NextResponse.json({ error: error.message || 'Unknown error' }, { status: 500 });
  }
}
