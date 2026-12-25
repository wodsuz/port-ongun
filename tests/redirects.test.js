const { test } = require("node:test");
const assert = require("node:assert/strict");
const { matchHas } = require("next/dist/shared/lib/router/utils/prepare-destination");

const config = require("../next.config.js");

/** Where a visitor on this host and protocol is sent, or null when they stay. */
const redirectFor = async (host, protocol) => {
  const req = { headers: { host, "x-forwarded-proto": protocol } };
  const rule = (await config.redirects()).find(({ has }) => matchHas(req, {}, has));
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
