const { callApi } = require("./setup");
const { afterEach, beforeEach, test } = require("node:test");
const assert = require("node:assert/strict");

const login = require("../pages/api/payment/login.ts").default;
const logout = require("../pages/api/payment/logout.ts").default;
const details = require("../pages/api/payment/details.ts").default;
const { createSessionToken, isValidSessionToken } = require("../lib/paymentAuth.ts");

const savedEnv = { ...process.env };

beforeEach(() => {
  process.env.PAYMENT_PASSWORD = "test-password";
  process.env.PAYMENT_SESSION_SECRET = "test-secret";
  process.env.PAYMENT_IBAN_PL_PLN = "PL00 TEST";
});

afterEach(() => {
  process.env = { ...savedEnv };
});

const signIn = (password) => callApi(login, { method: "POST", body: { password } });

test("the right password opens the payment details", async () => {
  const signedIn = await signIn("test-password");
  assert.equal(signedIn.status, 200);

  const cookie = signedIn.headers["set-cookie"];
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /SameSite=Strict/);

  const shown = await callApi(details, { headers: { cookie: cookie.split(";")[0] } });
  assert.equal(shown.status, 200);
  assert.ok(shown.body.accounts.some((account) => account.iban === "PL00 TEST"));
});

test("a wrong, missing or odd password is refused without a cookie", async () => {
  for (const password of ["wrong", "", undefined, { a: 1 }]) {
    const answer = await signIn(password);
    assert.equal(answer.status, 401);
    assert.equal(answer.headers["set-cookie"], undefined);
  }
});

test("nobody can sign in while no password is set", async () => {
  delete process.env.PAYMENT_PASSWORD;
  assert.equal((await signIn("")).status, 500);
});

test("payment details stay closed without a valid session", async () => {
  const forged = `${Date.now()}.${"0".repeat(64)}`;
  for (const headers of [{}, { cookie: "payment_auth=" }, { cookie: `payment_auth=${forged}` }]) {
    const answer = await callApi(details, { headers });
    assert.equal(answer.status, 401);
    assert.deepEqual(answer.body, { error: "Unauthorized" });
  }
});

test("a session ends after 8 hours", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_700_000_000_000 });
  const token = createSessionToken();
  assert.equal(isValidSessionToken(token), true);
  t.mock.timers.tick(8 * 60 * 60 * 1000 + 1);
  assert.equal(isValidSessionToken(token), false);
});

test("logging out clears the cookie", async () => {
  const answer = await callApi(logout, { method: "POST" });
  assert.equal(answer.status, 200);
  assert.match(answer.headers["set-cookie"], /^payment_auth=;.*Max-Age=0/);
});

test("the payment routes refuse other request methods", async () => {
  assert.equal((await callApi(login, { method: "GET" })).status, 405);
  assert.equal((await callApi(logout, { method: "GET" })).status, 405);
  assert.equal((await callApi(details, { method: "POST" })).status, 405);
});
