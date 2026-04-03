import { Queue } from 'bullmq';
import dotenv from 'dotenv';

dotenv.config();

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
};

const analysisQueue = new Queue('phishing-analysis', { connection });

async function injectTestJobs() {
  console.log('Injecting test jobs into the BullMQ queue...');

  const jobs = [
    {
      name: 'Scan Phishing URL',
      data: {
        url: 'http://example.com/login',
        sourceId: 'email-12345'
      }
    },
    {
      name: 'Scan Benign URL',
      data: {
        url: 'https://www.google.com',
        sourceId: 'user-submit-99'
      }
    }
  ];

  for (const job of jobs) {
    // Add job to queue
    const addedJob = await analysisQueue.add(job.name, job.data, {
      attempts: 3,         // Retry up to 3 times
      backoff: {
        type: 'exponential',
        delay: 5000        // Wait 5s, 10s, 20s between retries
      },
      removeOnComplete: true, // Keep Redis memory clean
      removeOnFail: false
    });
    console.log(`Added Job ID: ${addedJob.id} | Target: ${job.data.url}`);
  }

  console.log('Finished injecting jobs. Make sure your worker is running!');
  process.exit(0);
}

injectTestJobs();
