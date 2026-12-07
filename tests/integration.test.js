import { describe, it, expect, beforeAll, beforeEach, afterEach, afterAll } from 'vitest';
import { spawn, execSync } from 'child_process';
import fetch from 'node-fetch';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let serverProcess;
const TEST_PORT = 3001;
const BASE_URL = `http://localhost:${TEST_PORT}`;

function killPort(port) {
  try {
    execSync(`fuser -k ${port}/tcp 2>/dev/null || true`, { stdio: 'ignore' });
  } catch {
    // Ignore errors
  }
}

async function startServer() {
  killPort(TEST_PORT);
  await sleep(500);

  return new Promise((resolve, reject) => {
    serverProcess = spawn('npm', ['run', 'start'], {
      cwd: process.cwd(),
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, PORT: String(TEST_PORT) },
    });

    let resolved = false;
    const resolveOnce = () => {
      if (!resolved) {
        resolved = true;
        setTimeout(resolve, 1000);
      }
    };

    serverProcess.stdout.on('data', (data) => {
      const output = data.toString().trim();
      console.log(`[server] ${output}`);
      if (
        output.includes('Ready in') ||
        output.includes('started server on') ||
        output.includes(`localhost:${TEST_PORT}`)
      ) {
        resolveOnce();
      }
    });

    serverProcess.stderr.on('data', (data) => {
      console.error(`[server error] ${data.toString().trim()}`);
    });

    serverProcess.on('error', (err) => {
      if (!resolved) reject(err);
    });

    serverProcess.on('exit', (code) => {
      if (code !== 0 && code !== null && !resolved) {
        reject(new Error(`Server exited with code ${code}`));
      }
    });

    setTimeout(() => {
      if (!resolved) reject(new Error('Server startup timeout'));
    }, 30000);
  });
}

async function stopServer() {
  if (serverProcess) {
    console.log('[test] Stopping server...');
    serverProcess.kill('SIGTERM');
    await new Promise((resolve) => {
      serverProcess.on('exit', resolve);
      setTimeout(resolve, 5000);
    });
    serverProcess = null;
    console.log('[test] Server stopped');
  }
  killPort(TEST_PORT);
}

async function buildProject() {
  return new Promise((resolve, reject) => {
    const buildProcess = spawn('npm', ['run', 'build'], {
      cwd: process.cwd(),
      stdio: 'inherit',
    });
    buildProcess.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Build failed with code ${code}`));
    });
    buildProcess.on('error', reject);
  });
}

describe('E2E Tests - Server Integration', () => {
  beforeAll(async () => {
    console.log('Building project...');
    await buildProject();
    console.log('Build complete');
  }, 120000);

  beforeEach(async () => {
    console.log('Starting server for test...');
    await startServer();
    console.log('Server ready');
    await sleep(1000);
  }, 60000);

  afterEach(async () => {
    await stopServer();
  }, 10000);

  afterAll(async () => {
    killPort(TEST_PORT);
  });

  it('home page returns 200 and contains "Em construção"', async () => {
    const response = await fetch(BASE_URL);
    expect(response.status).toBe(200);

    const html = await response.text();
    expect(html).toContain('Em construção');
  });

  it('non-existent route returns 404', async () => {
    const response = await fetch(`${BASE_URL}/this-route-does-not-exist-12345`);
    expect(response.status).toBe(404);
  });
});
