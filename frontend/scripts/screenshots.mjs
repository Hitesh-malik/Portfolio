/**
 * Saves a screenshot of every project in src/data/projects.ts to public/work/<slug>.png,
 * using the Chrome or Edge already installed on this computer.
 *
 *   npm run screenshots                   only projects without a screenshot yet
 *   npm run screenshots -- --force        retake all of them
 *   npm run screenshots -- --wait=15000   give slow sites longer to load (ms, default 8000)
 *
 * Set BROWSER_PATH to use a specific Chrome/Edge/Chromium executable.
 */
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { projects } from "../src/data/projects.ts";

const run = promisify(execFile);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const force = process.argv.includes("--force");
const wait = Number(process.argv.find((a) => a.startsWith("--wait="))?.split("=")[1]) || 8000;

function findBrowser() {
  const candidates = [
    process.env.BROWSER_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
  ];
  return candidates.find((p) => p && existsSync(p));
}

async function screenshot(browser, url, file) {
  const profile = mkdtempSync(path.join(os.tmpdir(), "portfolio-shot-"));
  try {
    await run(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--mute-audio",
        "--no-first-run",
        "--no-default-browser-check",
        `--user-data-dir=${profile}`,
        "--window-size=1440,900",
        // Lets preloaders and intro animations finish before the capture.
        `--virtual-time-budget=${wait}`,
        `--screenshot=${file}`,
        url,
      ],
      { timeout: 90_000 },
    );
  } finally {
    rmSync(profile, { recursive: true, force: true });
  }
  return existsSync(file) && statSync(file).size > 5_000;
}

const browser = findBrowser();
if (!browser) {
  console.error("No Chrome or Edge found. Set BROWSER_PATH to a Chrome/Edge/Chromium executable.");
  process.exit(1);
}

let made = 0;
let failed = 0;
for (const p of projects) {
  // Only local screenshot paths (e.g. /work/foo.png) are generated here.
  if (!p.image?.startsWith("/") || !p.previewUrl) continue;
  const file = path.join(root, "public", p.image);
  mkdirSync(path.dirname(file), { recursive: true });
  if (!force && existsSync(file)) {
    console.log(`  skip  ${p.title} (already have ${p.image})`);
    continue;
  }
  process.stdout.write(`  shot  ${p.title} <- ${p.previewUrl} ... `);
  try {
    const ok = await screenshot(browser, p.previewUrl, file);
    console.log(ok ? "done" : "empty");
    if (ok) made++;
    else failed++;
  } catch (e) {
    console.log(`failed (${e.message.split("\n")[0]})`);
    failed++;
  }
}
console.log(`\n${made} new screenshot(s) in public/work${failed ? `, ${failed} failed` : ""}. Rebuild or restart the dev server to see them.`);
