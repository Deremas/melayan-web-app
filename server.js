"use strict";

const fs = require("fs");
const path = require("path");
const { parseEnv } = require("node:util");

/*
 * cPanel/Passenger runtime environment fallback.
 *
 * Some Passenger configurations can start the Node process without
 * propagating Apache SetEnv values into process.env.
 *
 * Load our private runtime env file before Next.js is imported.
 */
const runtimeEnvFile = path.join(__dirname, ".env.production.local");

if (fs.existsSync(runtimeEnvFile)) {
  const fileEnv = parseEnv(fs.readFileSync(runtimeEnvFile, "utf8"));

  for (const [key, value] of Object.entries(fileEnv)) {
    // Override only missing/empty environment variables.
    if (
      process.env[key] === undefined ||
      process.env[key] === null ||
      process.env[key] === ""
    ) {
      process.env[key] = value;
    }
  }
}

/*
 * Temporary diagnostic.
 * This NEVER prints the actual API key.
 */
console.log("Runtime environment check:", {
  RESEND_API_KEY: Boolean(process.env.RESEND_API_KEY),
  LEAD_EMAIL_FROM: Boolean(process.env.LEAD_EMAIL_FROM),
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "missing",
});

const http = require("http");
const next = require("next");
const { startProcessWatchdog } = require("./lib/process-watchdog.js");

process.chdir(__dirname);

const dev = false;
const port = Number(process.env.PORT || 3000);

if (!port || Number.isNaN(port)) {
  throw new Error(
    "PORT is not set or invalid. Check Passenger/Node.js Selector.",
  );
}

const app = next({
  dev,
  dir: __dirname,
  hostname: "0.0.0.0",
  port,
});

const handle = app.getRequestHandler();

startProcessWatchdog();

app
  .prepare()
  .then(() => {
    const server = http.createServer((req, res) => {
      handle(req, res);
    });

    server.listen(port, "0.0.0.0", () => {
      console.log(`Next.js app is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start Next.js app:", err);
    process.exit(1);
  });
