import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const debugPort = process.env.CHROME_DEBUG_PORT ?? "9222";
const baseUrl = process.env.QA_URL ?? "http://localhost:3001";
const defaultRoutes = [
  "/businesses/water-beverages/nova-water",
  "/products",
  "/products/nova-water-10l",
  "/quality",
];
const routes = process.env.QA_ROUTES?.split(",").filter(Boolean) ?? defaultRoutes;
const viewportCatalog = { 320: [320, 568], 375: [375, 667], 390: [390, 844], 430: [430, 932], 768: [768, 1024], 1024: [1024, 768], 1440: [1440, 900] };
const selectedWidths = process.env.QA_WIDTHS?.split(",").map(Number).filter((width) => viewportCatalog[width]);
const viewports = selectedWidths?.length
  ? selectedWidths.map((width) => viewportCatalog[width])
  : process.env.QA_SMOKE === "true"
    ? [[390, 844], [1440, 900]]
    : Object.values(viewportCatalog);
const outputDirectory = path.join(process.cwd(), ".next", "qa-public-routes");
const routeWaitMilliseconds = Number(process.env.QA_WAIT_MS ?? "500");
const metricsOnly = process.env.QA_METRICS_ONLY === "true";
const scrollSelector = process.env.QA_SCROLL_SELECTOR;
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
async function evaluate(expression) {
  const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  return result.result.value;
}
async function capture(name) {
  const result = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await writeFile(path.join(outputDirectory, `${name}.png`), Buffer.from(result.data, "base64"));
}

await send("Page.enable");
await send("Runtime.enable");
const report = [];

for (const route of routes) {
  const slug = route.slice(1).replaceAll("/", "-");
  for (const [width, height] of viewports) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 768 });
    await send("Page.navigate", { url: `${baseUrl}${route}` });
    await pause(routeWaitMilliseconds);
    await evaluate(`new Promise((resolve) => {
      const started = Date.now();
      const check = () => {
        const ready = document.querySelector('h1') && !document.body.textContent?.trim().startsWith('Loading');
        if (ready || Date.now() - started > 8000) resolve();
        else setTimeout(check, 100);
      };
      check();
    })`);
    await evaluate(`Promise.race([Promise.all(Array.from(document.images).map((image) => image.decode().catch(() => undefined))), new Promise((resolve) => setTimeout(resolve, 900))])`);
    if (scrollSelector) {
      await evaluate(`document.querySelector(${JSON.stringify(scrollSelector)})?.scrollIntoView({ block: "start", behavior: "instant" })`);
      await pause(200);
    } else {
      await evaluate(`window.scrollTo(0, 0)`);
    }
    const metrics = await evaluate(`({
      viewportWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      h1Count: document.querySelectorAll('h1').length,
      title: document.title,
      brokenImages: Array.from(document.images).filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.currentSrc || image.src)
    })`);
    if (!metricsOnly) await capture(`${slug}-${width}-top`);
    if (!metricsOnly && (width === 390 || width === 1440)) {
      await evaluate(`window.scrollTo(0, (document.documentElement.scrollHeight - window.innerHeight) * 0.55)`);
      await pause(250);
      await capture(`${slug}-${width}-middle`);
      await evaluate(`window.scrollTo(0, document.documentElement.scrollHeight)`);
      await pause(250);
      await capture(`${slug}-${width}-bottom`);
    }
    report.push({ route, width, height, ...metrics });
  }
}

await writeFile(path.join(outputDirectory, "report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
socket.close();
