import { chromium } from 'playwright-extra';
import stealth from 'puppeteer-extra-plugin-stealth';

// Use the stealth plugin to avoid basic bot detection mechanisms
chromium.use(stealth());

/**
 * Safely executes a URL in a headless Chromium environment and extracts behavioral features.
 * @param {string} url - The suspicious URL to analyze.
 * @returns {Promise<{ features: object, screenshotBuffer: Buffer|null }>} 
 */
export async function executeSandbox(url) {
  console.log(`[Sandbox] Launching isolated browser...`);
  
  // Launch headless browser. In production with gVisor, '--no-sandbox' is often required 
  // because the outermost container is already sandboxed.
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--disable-dev-shm-usage', '--no-sandbox'] 
  });
  
  console.log(`[Sandbox] Creating clean execution context...`);
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true // Phishing sites often have invalid certs
  });
  
  const page = await context.newPage();
  
  // Structures to hold our behavioral signals
  const features = { 
    initialUrl: url,
    finalUrl: null,
    title: '', 
    networkRequests: [], 
    formsFound: 0,
    hasPasswordInput: false,
    externalScripts: 0,
    textContent: '',
    error: null
  };

  // Intercept and log network requests to track redirects and payload fetching
  page.on('request', req => {
    features.networkRequests.push({ url: req.url(), type: req.resourceType() });
    if (req.resourceType() === 'script' && !req.url().includes(new URL(url).hostname)) {
      features.externalScripts++;
    }
  });

  let screenshotBuffer = null;

  try {
    console.log(`[Sandbox] Navigating to target: ${url}`);
    
    // Crucial: wait for networkidle to ensure JavaScript payloads have detonated
    // We enforce a hard 15-second timeout because attackers often tarpit connections
    await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
    
    features.finalUrl = page.url();
    features.title = await page.title();
    
    // Extract DOM-based behavioral signals
    features.formsFound = await page.locator('form').count();
    features.hasPasswordInput = await page.locator('input[type="password"]').count() > 0;
    
    // Extract full text content for the Aegis Tone Model
    console.log(`[Sandbox] Extracting page content for AI analysis...`);
    features.textContent = await page.innerText('body');
    
    console.log(`[Sandbox] Capturing visual footprint...`);
    screenshotBuffer = await page.screenshot({ fullPage: true });
    
    console.log(`[Sandbox] Analysis complete for ${url}`);
  } catch (err) {
    console.warn(`[Sandbox] Execution interrupted or timed out: ${err.message}`);
    features.error = err.message;
  } finally {
    // ALWAYS tear down the context to prevent state leakage between jobs
    await context.close();
    await browser.close();
  }

  return { features, screenshotBuffer };
}
