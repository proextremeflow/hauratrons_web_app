import { defineConfig, devices } from "@playwright/test";

// End-to-end tests run against the production standalone server, the same
// artifact the container image ships. Run `npm run build` first.
// They use the Google Chrome already installed on the machine (and on GitHub's
// ubuntu runners), so no browser download is needed.
const PORT = 3210;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : [["list"]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  webServer: {
    command: "node .next/standalone/server.js",
    url: `http://127.0.0.1:${PORT}/api/health`,
    // Never attach to a server that happens to be running already: a stale
    // build would make the results meaningless.
    reuseExistingServer: false,
    timeout: 60_000,
    env: {
      PORT: String(PORT),
      HOSTNAME: "127.0.0.1",
      APP_VERSION: "e2e",
      NODE_ENV: "production",
    },
  },
});
