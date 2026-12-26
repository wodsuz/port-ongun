require("./setup");
const { afterEach, test } = require("node:test");
const assert = require("node:assert/strict");

const { claimOffer, offerFits } = require("../lib/offer.ts");

afterEach(() => {
  delete global.window;
});

test("the offer belongs to guides and service pages only", () => {
  assert.equal(offerFits("/resources/when-to-automate-a-task"), true);
  assert.equal(offerFits("/services/browser-automation"), true);
  for (const pathname of ["/", "/contact", "/privacy", "/payment", "/tr"]) {
    assert.equal(offerFits(pathname), false, pathname);
  }
});

test("the offer is shown once and never again", () => {
  const stored = {};
  global.window = {
    localStorage: { getItem: (key) => stored[key] ?? null, setItem: (key, value) => (stored[key] = value) },
  };
  assert.equal(claimOffer(), true);
  assert.equal(claimOffer(), false);
});

test("the offer stays away when the browser cannot remember it", () => {
  global.window = {
    get localStorage() {
      throw new Error("blocked");
    },
  };
  assert.equal(claimOffer(), false);
});
