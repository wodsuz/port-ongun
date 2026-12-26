require("./setup");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const { automationTime } = require("../lib/automationTime.ts");
const AutomationCalculator = require("../components/AutomationCalculator.tsx").default;

test("the calculator counts the time saved and when it pays back", () => {
  const result = automationTime({ minutesPerRun: 10, runsPerMonth: 60, hoursToBuild: 18, upkeepPerMonth: 1 });
  assert.deepEqual(result, { byHandPerYear: 120, savedInFirstYear: 90, monthsToPayBack: 2 });
});

test("an automation that needs as much care as the task never pays back", () => {
  const result = automationTime({ minutesPerRun: 5, runsPerMonth: 12, hoursToBuild: 4, upkeepPerMonth: 1 });
  assert.equal(result.monthsToPayBack, null);
  assert.equal(result.savedInFirstYear, -4);
});

test("the calculator shows the result of its example without scripts", () => {
  const text = renderToStaticMarkup(createElement(AutomationCalculator)).replace(/<[^>]+>/g, "");
  assert.ok(text.includes("By hand: 120 hours a year"));
  assert.ok(text.includes("88 hours saved"));
  assert.ok(text.includes("2.2 months"));
});
