import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './test',
  testMatch: /.*\.spec\.mjs/,
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:48627/shieldinbox/', browserName: 'chromium' },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 48627 --strictPort --base /shieldinbox/',
    url: 'http://127.0.0.1:48627/shieldinbox/',
  },
});
