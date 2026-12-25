const { callApi } = require("./setup");
const { afterEach, beforeEach, test } = require("node:test");
const assert = require("node:assert/strict");

const newsletter = require("../pages/api/newsletter.ts").default;

const savedEnv = { ...process.env };
const savedFetch = global.fetch;
let sent;

beforeEach(() => {
  process.env.BREVO_API_KEY = "test-key";
  process.env.BREVO_LIST_ID = "3";
  process.env.BREVO_CONFIRM_TEMPLATE_ID = "5";
  sent = [];
  global.fetch = async (url, options) => {
    sent.push({ url, ...options, body: JSON.parse(options.body) });
    return { ok: true, status: 201 };
  };
});

afterEach(() => {
  process.env = { ...savedEnv };
  global.fetch = savedFetch;
});

const headers = { origin: "https://www.ongundemirag.com", host: "www.ongundemirag.com" };
const signUp = (body, extra) => callApi(newsletter, { method: "POST", headers, body, ...extra });

test("the newsletter stays hidden and closed until every setting exists", async () => {
  assert.deepEqual((await callApi(newsletter)).body, { enabled: true });
  delete process.env.BREVO_LIST_ID;
  assert.deepEqual((await callApi(newsletter)).body, { enabled: false });
  assert.equal((await signUp({ email: "a@example.com", consent: true })).status, 503);
  assert.equal(sent.length, 0);
});

test("a sign-up with consent asks for a confirmation email", async () => {
  const answer = await signUp({ email: " a@example.com ", consent: true });
  assert.equal(answer.status, 200);
  assert.equal(sent.length, 1);
  assert.match(sent[0].url, /doubleOptinConfirmation$/);
  assert.equal(sent[0].body.email, "a@example.com");
  assert.deepEqual(sent[0].body.includeListIds, [3]);
});

test("nothing is sent without consent, with a bad address, from another site or by a form filler", async () => {
  assert.equal((await signUp({ email: "a@example.com" })).status, 400);
  assert.equal((await signUp({ email: "a@example.com", consent: "yes" })).status, 400);
  assert.equal((await signUp({ email: "not-an-address", consent: true })).status, 400);
  assert.equal((await signUp(undefined)).status, 400);
  const elsewhere = { headers: { ...headers, origin: "https://example.com" } };
  assert.equal((await signUp({ email: "a@example.com", consent: true }, elsewhere)).status, 403);
  await signUp({ email: "a@example.com", consent: true, website: "x" });
  assert.equal(sent.length, 0);
});

test("a failure at the email service is reported to the visitor", async (t) => {
  t.mock.method(console, "error", () => {});
  global.fetch = async () => ({ ok: false, status: 401 });
  assert.equal((await signUp({ email: "a@example.com", consent: true })).status, 502);
});
