import { defineConfig, devices } from "@playwright/test";

// E2E_PORT lets parallel worktrees run the e2e suite without colliding.
const port = Number(process.env.E2E_PORT ?? 4173);

// Software WebGL, so the 3D stage draws on CI runners with no GPU.
const softwareWebGL = {
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
};

export default defineConfig({
  testDir: "e2e",
  forbidOnly: true,
  // One retry, so a test that fails then passes is reported as flaky rather
  // than as a plain failure. failOnFlakyTests keeps a flaky run red: a flake
  // blocks the merge until it is fixed (docs/TESTING_STANDARDS.md).
  retries: 1,
  failOnFlakyTests: true,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}` },
  projects: [
    {
      name: "chromium",
      testIgnore: /mobile\.spec\.ts/,
      use: { ...devices["Desktop Chrome"], launchOptions: softwareWebGL },
    },
    {
      // A common Android phone width, with touch: the smoke tests and the
      // phone-only checks run here too.
      name: "mobile",
      testMatch: /(smoke|no-webgl|mobile)\.spec\.ts/,
      use: {
        ...devices["Pixel 7"],
        viewport: { width: 360, height: 740 },
        launchOptions: softwareWebGL,
      },
    },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${port} --strictPort`,
    port,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
