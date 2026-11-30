// Shared playwright launch + screenshot helper for the capture scripts.
//
// Every capture walks a real running app in system chromium (no download)
// and saves 2x screenshots to an out dir. The per-script differences are the
// viewport size and the settle wait before each shot.
import { chromium } from "playwright-core";

export async function launchCapture({ out, width = 1400, height = 900, waitMs = 600 } = {}) {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM ?? "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("  [pageerror]", e.message.slice(0, 160)));
  const shot = async (name) => {
    await page.waitForTimeout(waitMs);
    await page.screenshot({ path: `${out}/${name}.png` });
    console.log("  shot", name, "->", page.url());
  };
  return { browser, ctx, page, shot };
}
