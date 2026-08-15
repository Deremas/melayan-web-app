import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const debugPort = process.env.CHROME_DEBUG_PORT ?? "9222";
const baseUrl = process.env.QA_URL ?? "http://localhost:3001";
const outputDirectory = path.join(process.cwd(), ".next", "qa-cdp");

await mkdir(outputDirectory, { recursive: true });

const targets = await fetch(`http://localhost:${debugPort}/json`).then((response) => response.json());
const target = targets.find((entry) => entry.type === "page");

if (!target) throw new Error("No Chrome page target found.");

const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let sequence = 0;
const pending = new Map();

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (!message.id) return;
  const handler = pending.get(message.id);
  if (!handler) return;
  pending.delete(message.id);
  if (message.error) handler.reject(new Error(message.error.message));
  else handler.resolve(message.result);
});

function send(method, params = {}) {
  const id = ++sequence;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

const pause = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

await send("Page.enable");
await send("Runtime.enable");

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  return result.result.value;
}

async function capture(name) {
  const result = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
  });
  await writeFile(path.join(outputDirectory, `${name}.png`), Buffer.from(result.data, "base64"));
}

async function load(width, height) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 768,
  });
  await send("Page.navigate", { url: baseUrl });
  await pause(1200);
  await evaluate(`Promise.race([
    Promise.all(Array.from(document.images).map((image) => image.decode().catch(() => undefined))),
    new Promise((resolve) => setTimeout(resolve, 3000))
  ])`);
  await pause(300);
}

async function captureTrail(prefix) {
  for (const [label, fraction] of [["upper", 0.25], ["middle", 0.5], ["lower", 0.75], ["bottom", 1]]) {
    await evaluate(`window.scrollTo(0, (document.documentElement.scrollHeight - window.innerHeight) * ${fraction})`);
    await pause(250);
    await capture(`${prefix}-${label}`);
  }
}

const viewports = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1440, 900],
];

const report = [];

for (const [width, height] of viewports) {
  await load(width, height);
  const metrics = await evaluate(`({
    viewportWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    overflow: document.documentElement.scrollWidth > window.innerWidth,
    title: document.title
  })`);
  await capture(`home-${width}`);
  report.push({ width, height, ...metrics });
}

await load(390, 844);
await evaluate(`document.querySelector('#businesses')?.scrollIntoView()`);
await pause(250);
await capture("home-390-businesses");
await captureTrail("home-390");
await evaluate(`window.scrollTo(0, 0)`);
await evaluate(`document.querySelector('[aria-label="Open navigation menu"]')?.click()`);
await pause(350);
await capture("mobile-menu-390");
const mobileMenuVisible = await evaluate(`Boolean(document.querySelector('[data-slot="sheet-content"]'))`);

await load(1440, 900);
await evaluate(`document.querySelector('#businesses')?.scrollIntoView()`);
await pause(250);
await capture("home-1440-businesses");
await captureTrail("home-1440");
await evaluate(`window.scrollTo(0, 0)`);
await evaluate(`Array.from(document.querySelectorAll('button')).find((button) => button.textContent?.includes('Businesses'))?.click()`);
await pause(250);
await capture("mega-menu-1440");
const megaExpanded = await evaluate(`document.querySelector('button[aria-controls]')?.getAttribute('aria-expanded')`);
await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" });
await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape" });
await pause(100);
const megaClosedWithEscape = await evaluate(`document.querySelector('button[aria-controls]')?.getAttribute('aria-expanded') === 'false'`);

console.log(JSON.stringify({ report, mobileMenuVisible, megaExpanded, megaClosedWithEscape }, null, 2));
socket.close();
