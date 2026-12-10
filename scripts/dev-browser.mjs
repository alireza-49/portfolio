#!/usr/bin/env node
/**
 * Tiny CDP driver for local visual checks (no extra dependencies).
 *
 * Usage:
 *   node scripts/dev-browser.mjs shot <url> <out.png> [--mobile] [--width=390] [--height=844] [--wait=1800] [--scroll=0] [--full]
 *   node scripts/dev-browser.mjs perf <url> [--mobile] [--wait=2500]
 *   node scripts/dev-browser.mjs eval <url> <js-expression> [--mobile]
 *
 * Talks to a Chrome instance it starts itself on a random debugging port.
 */
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";

const CHROME = process.env.CHROME_BIN || "/usr/bin/google-chrome";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function arg(name, fallback) {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
}
const has = (name) => process.argv.includes(`--${name}`);

async function launch() {
  const profile = mkdtempSync(join(tmpdir(), "cdp-"));
  const port = 9300 + Math.floor(Math.random() * 400);
  const child = spawn(
    CHROME,
    [
      "--headless=new",
      "--no-sandbox",
      "--no-proxy-server",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      "--disable-backgrounding-occluded-windows",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--user-data-dir=${profile}`,
      `--remote-debugging-port=${port}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  let page = null;
  for (let i = 0; i < 100; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      page = list.find((t) => t.type === "page");
      if (page) break;
    } catch {}
    await sleep(100);
  }
  if (!page) {
    child.kill("SIGKILL");
    throw new Error("chrome did not expose a page target");
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let seq = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (!msg.id) {
      if (msg.method === "Runtime.consoleAPICalled") {
        events.push({
          kind: "console." + msg.params.type,
          text: msg.params.args
            .map((a) => a.value ?? a.description ?? a.unserializableValue ?? "")
            .join(" "),
        });
      } else if (msg.method === "Runtime.exceptionThrown") {
        const d = msg.params.exceptionDetails;
        events.push({
          kind: "exception",
          text: d.exception?.description || d.text,
        });
      } else if (msg.method === "Log.entryAdded") {
        events.push({ kind: "log." + msg.params.entry.level, text: msg.params.entry.text });
      }
      return;
    }
    const entry = pending.get(msg.id);
    if (!entry) return;
    pending.delete(msg.id);
    if (msg.error) entry.reject(new Error(JSON.stringify(msg.error)));
    else entry.resolve(msg.result);
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const close = () => {
    try { ws.close(); } catch {}
    child.kill("SIGKILL");
  };
  return { send, close, events };
}

async function main() {
  const mode = process.argv[2];
  const url = process.argv[3];
  if (!mode || !url) throw new Error("usage: dev-browser.mjs <shot|perf|eval> <url> [...]");
  const mobile = has("mobile");
  const width = Number(arg("width", mobile ? 390 : 1440));
  const height = Number(arg("height", mobile ? 844 : 900));
  const wait = Number(arg("wait", 1800));
  const scroll = Number(arg("scroll", 0));
  const { send, close, events } = await launch();
  try {
    await send("Page.enable");
    await send("Runtime.enable");
    await send("Log.enable");
    await send("Network.enable");
    await send("Network.setCacheDisabled", { cacheDisabled: true });
    const cpu = Number(arg("cpu", "1"));
    if (cpu > 1) await send("Emulation.setCPUThrottlingRate", { rate: cpu });
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 2,
      mobile,
    });
    if (mobile) await send("Emulation.setTouchEmulationEnabled", { enabled: true });
    if (has("reduced")) {
      await send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: "reduce" }],
      });
    }
    if (has("nojs")) {
      await send("Emulation.setScriptExecutionDisabled", { value: true });
    }
    if (has("fallback")) {
      await send("Page.addScriptToEvaluateOnNewDocument", {
        source:
          "(() => { const s = CSS.supports.bind(CSS); CSS.supports = (k, v) => /animation-timeline|scroll-timeline|view-timeline/.test(String(k) + String(v)) ? false : s(k, v); })();",
      });
    }
    await send("Page.navigate", { url });
    await sleep(wait);
    if (scroll) {
      await send("Runtime.evaluate", { expression: `window.scrollTo(0, ${scroll})` });
      await sleep(900);
    }
    if (mode !== "logs") {
      for (const e of events) {
        if (e.kind.startsWith("console.") && e.kind !== "console.error" && e.kind !== "console.warn") continue;
        if (e.kind === "log.info" || e.kind === "log.debug" || e.kind === "log.verbose") continue;
        console.error(`[${e.kind}] ${String(e.text).slice(0, 1200)}`);
      }
    }
    if (mode === "shot") {
      const out = process.argv[4] || "shot.png";
      mkdirSync(dirname(out), { recursive: true });
      const { data } = await send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: has("full"),
        ...(has("full") ? { clip: undefined } : {}),
      });
      writeFileSync(out, Buffer.from(data, "base64"));
      console.log(`saved ${out}`);
    } else if (mode === "eval") {
      const expr = process.argv[4];
      const { result } = await send("Runtime.evaluate", {
        expression: expr,
        awaitPromise: true,
        returnByValue: true,
      });
      console.log(JSON.stringify(result.value, null, 2));
    } else if (mode === "logs") {
      for (const e of events) console.log(`[${e.kind}] ${String(e.text).slice(0, 2000)}`);
    } else if (mode === "frames") {
      const expr = `(async () => {
        const frames = [];
        let last = performance.now();
        let running = true;
        const tick = (now) => { frames.push(now - last); last = now; if (running) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
        const steps = 40;
        for (let i = 0; i < steps; i++) {
          window.scrollBy(0, Math.round(window.innerHeight / 2));
          await new Promise((r) => setTimeout(r, 90));
        }
        running = false;
        await new Promise((r) => setTimeout(r, 200));
        const sorted = frames.slice(1).sort((a, b) => a - b);
        const p = (q) => Math.round(sorted[Math.floor(sorted.length * q)] || 0);
        return {
          frames: sorted.length,
          avg: Math.round(sorted.reduce((a, b) => a + b, 0) / (sorted.length || 1)),
          p50: p(0.5), p95: p(0.95), p99: p(0.99), max: Math.round(sorted.at(-1) || 0),
          over50: sorted.filter((f) => f > 50).length,
          over100: sorted.filter((f) => f > 100).length,
          scrollY: Math.round(scrollY), height: document.documentElement.scrollHeight,
        };
      })()`;
      const { result } = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
      console.log(JSON.stringify(result.value, null, 2));
    } else if (mode === "perf") {
      const metrics = await send("Performance.enable");
      await sleep(2000);
      const { metrics: list } = await send("Performance.getMetrics");
      const pick = (n) => list.find((m) => m.name === n)?.value;
      const info = await send("Runtime.evaluate", {
        expression: `(() => {
          const nav = performance.getEntriesByType('navigation')[0] || {};
          const paints = Object.fromEntries(performance.getEntriesByType('paint').map(p => [p.name, Math.round(p.startTime)]));
          const lcp = performance.getEntriesByType('largest-contentful-paint').at(-1);
          const long = performance.getEntriesByType('longtask') || [];
          const nodes = document.querySelectorAll('*').length;
          return {
            nodes,
            domContentLoaded: Math.round(nav.domContentLoadedEventEnd || 0),
            load: Math.round(nav.loadEventEnd || 0),
            paints,
            lcp: lcp ? Math.round(lcp.startTime) : null,
            layoutShift: performance.getEntriesByType('layout-shift').reduce((s, e) => s + (e.hadRecentInput ? 0 : e.value), 0),
            scrollHeight: document.documentElement.scrollHeight,
            bodyText: document.body.innerText.slice(0, 200),
          };
        })()`,
        returnByValue: true,
      });
      console.log(JSON.stringify({
        ...info.result.value,
        taskDurationMs: Math.round((pick("TaskDuration") || 0) * 1000),
        scriptDurationMs: Math.round((pick("ScriptDuration") || 0) * 1000),
        layoutDurationMs: Math.round((pick("LayoutDuration") || 0) * 1000),
        jsHeapMb: Math.round((pick("JSHeapUsedSize") || 0) / 1048576),
      }, null, 2));
    }
  } finally {
    close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
