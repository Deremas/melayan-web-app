"use strict";

const http = require("http");
const next = require("next");

process.chdir(__dirname);

const dev = false;
const port = Number(process.env.PORT || 3000);

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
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

app
  .prepare()
  .then(() => {
    const server = http.createServer((req, res) => {
      handle(req, res);
    });

    server.listen(port, "0.0.0.0", () => {
      console.log(`Next.js app is running on port ${port}`);
    });

    server.on("error", (error) => {
      console.error("Next.js HTTP server error:", error);
      process.exit(1);
    });
  })
  .catch((error) => {
    console.error("Failed to prepare Next.js app:", error);
    process.exit(1);
  });
