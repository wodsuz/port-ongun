require("./setup");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { pathToRegexp } = require("next/dist/compiled/path-to-regexp");
const { matchHas } = require("next/dist/shared/lib/router/utils/prepare-destination");

const config = require("../next.config.js");
const { PAGES } = require("../lib/site.ts");

/** Where a visitor on this host and protocol is sent, or null when they stay. */
const redirectFor = async (host, protocol, pathname = "/") => {
  const req = { headers: { host, "x-forwarded-proto": protocol } };
  const rule = (await config.redirects()).find(
    ({ source, has }) => pathToRegexp(source).test(pathname) && matchHas(req, {}, has)
  );
  return rule ? rule.destination : null;
};

test("every variant of the address leads to https://www.ongundemirag.com in one step", async () => {
  const target = "https://www.ongundemirag.com/:path*";
  assert.equal(await redirectFor("ongundemirag.com", "https"), target);
  assert.equal(await redirectFor("ongundemirag.com", "http"), target);
  assert.equal(await redirectFor("www.ongundemirag.com", "http"), target);
});

test("the final address and local addresses are not redirected", async () => {
  assert.equal(await redirectFor("www.ongundemirag.com", "https"), null);
  assert.equal(await redirectFor("localhost:3000", "http"), null);
  assert.equal(await redirectFor("ongundemirag.com.example.com", "https"), null);
});

test("each printed address leads to a real page and names where the visit came from", async () => {
  for (const name of ["card", "flyer", "sticker"]) {
    const target = new URL(await redirectFor("www.ongundemirag.com", "https", `/${name}`), "https://www.ongundemirag.com");
    assert.ok(PAGES[target.pathname], name);
    assert.equal(target.searchParams.get("utm_source"), name);
    assert.equal(target.searchParams.get("utm_medium"), "print");
  }
});
