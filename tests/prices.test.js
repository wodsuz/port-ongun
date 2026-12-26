require("./setup");
const { beforeEach, test } = require("node:test");
const assert = require("node:assert/strict");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const SETTINGS = ["NEXT_PUBLIC_PRICE_COMPANY_WEBSITE", "NEXT_PUBLIC_PRICE_WEB_APP", "NEXT_PUBLIC_PRICE_AUTOMATION"];

/** The price section as built with these settings. They are read once, when the files load. */
const renderWith = (settings) => {
  Object.assign(process.env, settings);
  for (const file of ["../lib/prices.ts", "../components/Prices.tsx"]) delete require.cache[require.resolve(file)];
  return renderToStaticMarkup(createElement(require("../components/Prices.tsx").default));
};

beforeEach(() => SETTINGS.forEach((name) => delete process.env[name]));

test("no price section is shown until a price is set", () => {
  assert.equal(renderWith({}), "");
  assert.equal(renderWith({ NEXT_PUBLIC_PRICE_WEB_APP: " " }), "");
});

test("a plan with a price shows the price, who it is for and what is included", () => {
  const html = renderWith({ NEXT_PUBLIC_PRICE_COMPANY_WEBSITE: "€1" });
  assert.ok(html.includes("€1") && html.includes("For:") && html.includes("Included:"));
  assert.ok(html.includes('href="/services/company-websites"'));
  assert.ok(!html.includes('href="/services/browser-automation"'));
});
