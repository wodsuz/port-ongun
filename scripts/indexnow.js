// Tells Bing and other search engines that use IndexNow which pages changed.
// Runs by itself after "npm run deploy". By hand: npm run indexnow (add "-- --all" to send every page).
const fs = require("node:fs");
const path = require("node:path");

const publicDir = path.join(__dirname, "../public");
const KEY = "b76e72076f3ae6ecc68790a9e69230ea";
const HOST = "www.ongundemirag.com";
const DAY = 24 * 60 * 60 * 1000;

/** The addresses in the sitemap that changed in the last days. Without a number of days: all of them. */
const changedPages = (sitemap, days, now = Date.now()) =>
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>/g)]
    .filter(([, , date]) => days === undefined || now - Date.parse(date) <= days * DAY)
    .map(([, address]) => address);

const send = async (urlList) => {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`IndexNow answered ${response.status}`);
};

const main = async () => {
  const sitemap = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
  const pages = changedPages(sitemap, process.argv.includes("--all") ? undefined : 3);
  if (!pages.length) {
    console.log("IndexNow: no page changed in the last 3 days. Is lastmod in public/sitemap.xml up to date?");
    return;
  }
  try {
    await send(pages);
    console.log(`IndexNow: sent ${pages.length} addresses.`);
  } catch (error) {
    // The site is already online, so this must not make the deployment look failed.
    console.warn(`IndexNow: not sent (${error.message}). Try again with "npm run indexnow".`);
  }
};

module.exports = { changedPages, send, KEY };

if (require.main === module) main();
