require("./setup");
const { afterEach, test } = require("node:test");
const assert = require("node:assert/strict");

const savedEnv = { ...process.env };
const file = require.resolve("../lib/homeExperiment.ts");

/** Loads the experiment as a new visit does, with these settings. */
const visit = (settings) => {
  process.env = { ...savedEnv, ...settings };
  delete require.cache[file];
  return require(file);
};

afterEach(() => {
  process.env = { ...savedEnv };
  delete global.window;
});

test("without analytics everyone sees version A", (t) => {
  t.mock.method(Math, "random", () => 0.9);
  const experiment = visit({ NEXT_PUBLIC_GA_MEASUREMENT_ID: "" });
  assert.equal(experiment.experimentRuns, false);
  assert.equal(experiment.pickVersion(), "a");
});

test("with analytics each visit gets one version and keeps it", (t) => {
  let random = 0.9;
  t.mock.method(Math, "random", () => random);
  const experiment = visit({ NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TEST" });
  assert.equal(experiment.pickVersion(), "b");
  random = 0.1;
  assert.equal(experiment.pickVersion(), "b");
  assert.equal(visit({ NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TEST" }).pickVersion(), "a");
});

test("the winner is shown to everyone and ends the experiment", () => {
  const experiment = visit({ NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TEST", NEXT_PUBLIC_HOME_VERSION: "b" });
  assert.equal(experiment.experimentRuns, false);
  assert.equal(experiment.defaultVersion, "b");
  assert.equal(experiment.pickVersion(), "b");
});

test("a visit is counted once, after analytics has loaded", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const experiment = visit({ NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TEST" });
  const sent = [];
  global.window = {};
  experiment.reportShown("b");
  t.mock.timers.tick(1000);
  assert.equal(sent.length, 0);

  global.window.gtag = (...args) => sent.push(args);
  t.mock.timers.tick(1000);
  experiment.reportShown("b");
  t.mock.timers.tick(1000);
  assert.equal(sent.length, 1);
  assert.equal(sent[0][1], "home_version_shown");
  assert.equal(sent[0][2].home_version, "b");
});
