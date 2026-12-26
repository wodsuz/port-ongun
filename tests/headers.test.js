const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

require("./setup");
const { pathToRegexp } = require("next/dist/compiled/path-to-regexp");
const config = require("../next.config.js");
const { PAGES } = require("../lib/site.ts");

const staticHeaders = fs.readFileSync(path.join(__dirname, "../public/_headers"), "utf8");

test("every page sends the security headers", async () => {
  const [{ source, headers }] = await config.headers();
  assert.equal(source, "/:path*");

  const sent = Object.fromEntries(headers.map(({ key, value }) => [key, value]));
  assert.match(sent["Strict-Transport-Security"], /max-age=\d{8}/);
  assert.equal(sent["X-Content-Type-Options"], "nosniff");
  assert.equal(sent["X-Frame-Options"], "SAMEORIGIN");
  assert.equal(sent["Referrer-Policy"], "strict-origin-when-cross-origin");
  assert.equal(sent["Cross-Origin-Opener-Policy"], "same-origin");
  assert.match(sent["Permissions-Policy"], /camera=\(\).*microphone=\(\).*geolocation=\(\)/);
  assert.match(
    sent["Content-Security-Policy-Report-Only"],
    /script-src [^;]*https:\/\/ai-project-manager\.ongun-demirag\.workers\.dev/
  );
});

test("public pages are cached, private pages and server answers are not", async () => {
  const rules = await config.headers();
  const cacheOf = (pathname) =>
    rules
      .filter(({ source }) => pathToRegexp(source).test(pathname))
      .flatMap(({ headers }) => headers)
      .filter(({ key }) => key === "Cache-Control")
      .map(({ value }) => value)
      .join();

  for (const pathname of Object.keys(PAGES)) {
    assert.equal(cacheOf(pathname), "public, max-age=300, must-revalidate", pathname);
  }
  assert.equal(cacheOf("/payment"), "");
  assert.equal(cacheOf("/api/payment/details"), "no-store");
});

test("static files send the same security headers", async () => {
  const [{ headers }] = await config.headers();
  for (const { key, value } of headers.filter(({ key }) => !key.startsWith("Content-Security"))) {
    assert.ok(staticHeaders.includes(`${key}: ${value}`), key);
  }
});
