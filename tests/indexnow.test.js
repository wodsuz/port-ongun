const { afterEach, test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const { changedPages, KEY, send } = require("../scripts/indexnow.js");

const publicDir = path.join(__dirname, "../public");
const savedFetch = global.fetch;

afterEach(() => {
  global.fetch = savedFetch;
});

test("the key file for IndexNow is published", () => {
  assert.equal(fs.readFileSync(path.join(publicDir, `${KEY}.txt`), "utf8").trim(), KEY);
});

test("only pages that changed recently are sent, or all of them on request", () => {
  const sitemap = `<url><loc>https://a/new</loc>
    <lastmod>2026-12-26</lastmod></url><url><loc>https://a/old</loc>
    <lastmod>2026-11-01</lastmod></url>`;
  const now = Date.parse("2026-12-27");
  assert.deepEqual(changedPages(sitemap, 3, now), ["https://a/new"]);
  assert.deepEqual(changedPages(sitemap, undefined, now), ["https://a/new", "https://a/old"]);

  const real = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
  assert.equal(changedPages(real).length, real.match(/<loc>/g).length);
});

test("the addresses are sent with the key, and a refusal is reported", async () => {
  let sent;
  global.fetch = async (url, options) => {
    sent = { url, body: JSON.parse(options.body) };
    return { ok: true, status: 200 };
  };
  await send(["https://www.ongundemirag.com/"]);
  assert.equal(sent.url, "https://api.indexnow.org/indexnow");
  assert.equal(sent.body.key, KEY);
  assert.ok(sent.body.keyLocation.endsWith(`/${KEY}.txt`));
  assert.deepEqual(sent.body.urlList, ["https://www.ongundemirag.com/"]);

  global.fetch = async () => ({ ok: false, status: 403 });
  await assert.rejects(send([]), /403/);
});
