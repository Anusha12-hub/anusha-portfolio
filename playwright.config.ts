import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  timeout: 65000,
  workers: 1,
  use: {
    baseURL: "http://localhost:3210",
    channel: process.env.PW_CHANNEL || undefined,
    reducedMotion: "reduce",
  },
  webServer: {
    env: { RESEND_API_KEY: "", CONTACT_FROM: "" },
    command: "npm run start -- -p 3210",
    url: "http://localhost:3210",
  },
});
