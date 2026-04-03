import { executeSandbox } from './sandbox.js';

async function runLocalTest() {
  console.log('Testing the Sandbox Execution directly (without Redis Queue)\n');
  
  const testUrl = 'https://example.com';
  console.log(`Target URL: ${testUrl}`);
  
  const { features, screenshotBuffer, error } = await executeSandbox(testUrl);
  
  if (error) {
    console.error('[-] Sandbox Execution Failed:', error);
  } else {
    console.log('\n[+] Sandbox Output JSON:');
    console.log(JSON.stringify(features, null, 2));
    
    if (screenshotBuffer) {
      console.log(`\n[+] Visual Verification: Captured screenshot buffer of length ${screenshotBuffer.length} bytes.`);
    }
  }
}

runLocalTest();
