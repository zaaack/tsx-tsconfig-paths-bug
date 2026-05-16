import { Worker } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const workerPath = resolve(__dirname, 'worker.ts');

const worker = new Worker(workerPath, {
  execArgv: ['--import', 'tsx'],
});

worker.on('message', (msg) => console.log('[main] from worker:', msg));
worker.on('error', (err) => console.error('[main] worker error:', err));
worker.on('exit', (code) => console.log('[main] worker exited with code', code));
