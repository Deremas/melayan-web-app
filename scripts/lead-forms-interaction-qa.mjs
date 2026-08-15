const routes = ["/contact", "/get-a-quote", "/become-an-agent", "/corporate-supply"];
const targets = await fetch("http://localhost:9222/json").then((response) => response.json());
const target = targets.find((entry) => entry.type === "page");
if (!target) throw new Error("No Chrome page target found.");

const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.addEventListener("open", resolve, { once: true }); socket.addEventListener("error", reject, { once: true }); });
let sequence = 0;
const pending = new Map();
socket.addEventListener("message", (event) => { const message = JSON.parse(event.data); if (!message.id) return; const handler = pending.get(message.id); if (!handler) return; pending.delete(message.id); if (message.error) handler.reject(new Error(message.error.message)); else handler.resolve(message.result); });
const send = (method, params = {}) => { const id = ++sequence; socket.send(JSON.stringify({ id, method, params })); return new Promise((resolve, reject) => pending.set(id, { resolve, reject })); };
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;
const pause = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

await send("Page.enable");
await send("Runtime.enable");
const report = [];
for (const route of routes) {
  await send("Page.navigate", { url: `http://localhost:3001${route}` });
  await pause(1_000);
  await evaluate("document.querySelector('form:has(input[name=submissionKey])')?.requestSubmit()");
  await pause(100);
  const before = await evaluate(`({ path: location.pathname, search: location.search, invalidFields: document.querySelectorAll('[aria-invalid="true"]').length, fullNameError: document.querySelector('#fullName-error')?.textContent ?? null })`);
  await evaluate(`document.querySelector('[name="fullName"]')?.focus()`);
  await send("Input.insertText", { text: "QA Reviewer" });
  await pause(100);
  const after = await evaluate(`({ path: location.pathname, search: location.search, invalidFields: document.querySelectorAll('[aria-invalid="true"]').length, fullNameError: document.querySelector('#fullName-error')?.textContent ?? null })`);
  report.push({ route, before, after, staleErrorCleared: Boolean(before.fullNameError) && after.fullNameError === null, urlStayedClean: after.path === route && after.search === "" });
}
console.log(JSON.stringify(report, null, 2));
socket.close();
