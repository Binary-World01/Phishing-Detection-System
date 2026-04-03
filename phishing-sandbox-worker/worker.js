import { Worker } from 'bullmq';
import { createClient } from '@supabase/supabase-js';
import { executeSandbox } from './sandbox.js';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import crypto from 'crypto';

// Load environment variables
dotenv.config();

// Supabase Setup
// In production, ALWAYS use the SERVICE_ROLE_KEY to bypass Row-Level Security for worker actions.
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://xyzcompany.supabase.co';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy_key';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Redis connection config (ioredis is used under the hood by BullMQ)
const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
};

console.log('[Worker] Starting Phishing Sandbox Worker...');
console.log(`[Worker] Connecting to Redis at ${connection.host}:${connection.port}`);

// Initialize the BullMQ Worker
const worker = new Worker('phishing-analysis', async job => {
  const { url, sourceId } = job.data;
  console.log(`\n==============================================`);
  console.log(`[Worker] Picked up Job ID: ${job.id}`);
  console.log(`[Worker] Target URL: ${url}`);
  
  // 1. Detonate the URL in the Sandbox
  const { features, screenshotBuffer, error } = await executeSandbox(url);
  
  if (error) {
    throw new Error(`Sandbox execution failed: ${error}`);
  }

  // 2. Process and Store Artifacts
  let artifactPath = null;
  if (screenshotBuffer) {
    console.log(`[Worker] Uploading screenshot to Supabase Storage...`);
    const fileName = `${job.id}-${crypto.randomBytes(4).toString('hex')}.png`;
    
    // Attempt upload (Requires a 'sandbox-artifacts' bucket in Supabase)
    try {
      const { data, error: uploadError } = await supabase.storage
        .from('sandbox-artifacts')
        .upload(fileName, screenshotBuffer, { contentType: 'image/png' });
        
      if (uploadError) {
        console.warn(`[Worker] Storage upload failed (Check Supabase credentials): ${uploadError.message}`);
        // Fallback: save locally for testing if Supabase is not fully configured
        await fs.writeFile(`./${fileName}`, screenshotBuffer);
        artifactPath = `local-fallback/${fileName}`;
      } else {
        artifactPath = data.path;
        console.log(`[Worker] Screenshot uploaded to Supabase: ${artifactPath}`);
      }
    } catch (e) {
      console.warn(`[Worker] Skipped real upload, saved locally instead.`);
      await fs.writeFile(`./${fileName}`, screenshotBuffer);
      artifactPath = `local-fallback/${fileName}`;
    }
  }

  // 3. Assemble and log the final feature vector
  const analysisResult = {
    jobId: job.id,
    sourceId,
    timestamp: new Date().toISOString(),
    features,
    artifactPath,
    // A mock risk score logic based on extracted features
    riskScore: calculateMockRiskScore(features)
  };

  console.log(`[Worker] Analysis Complete. Result:`);
  console.log(JSON.stringify(analysisResult, null, 2));
  console.log(`==============================================\n`);

  // In a real system, you would push this result to another queue or database table
  // for the ML model to finalize or for the dashboard to render.
  return analysisResult;

}, { 
  connection,
  concurrency: 2 // Keep concurrency low. Headless browsers are memory/CPU intensive.
});

// Event Listeners for Observability
worker.on('completed', job => {
  console.log(`[Worker] Job ${job.id} completed successfully!`);
});

worker.on('failed', (job, err) => {
  console.error(`[Worker] Job ${job.id} failed with error: ${err.message}`);
});

// Graceful Shutdown handling
process.on('SIGINT', async () => {
    console.log('[Worker] Gracefully shutting down...');
    await worker.close();
    process.exit(0);
});

/**
 * Mock Risk Scoring based on MVP features.
 */
function calculateMockRiskScore(features) {
  let score = 0;
  if (features.hasPasswordInput) score += 40;
  if (features.externalScripts > 2) score += 20;
  if (features.formsFound > 0) score += 10;
  if (features.initialUrl !== features.finalUrl) score += 15; // Redirects
  
  return Math.min(score, 100);
}
