// Screenshot the routre dashboard (the loopback /ui settings page).
//
//   tools/capture/routre-demo.sh                              # start gateway + traffic
//   node tools/capture/routre.mjs /tmp/shots/routre
//
// PLAYWRIGHT_CHROMIUM overrides the browser binary (default: system chromium).
import { launchCapture } from "./_lib.mjs";

const OUT = process.argv[2] ?? "/tmp/shots/routre";
const URL = process.env.ROUTRE_UI ?? "http://127.0.0.1:20128/ui";

const { browser, page, shot } = await launchCapture({ out: OUT, width: 1280, height: 900 });
try {
await page.goto(URL, { waitUntil: "networkidle" });
await shot("routre-dashboard");
await page.screenshot({ path: `${OUT}/routre-dashboard-full.png`, fullPage: true });
} finally {
// The ledger is a CLI surface, so render it as text next to the dashboard.
await browser.close();
}
