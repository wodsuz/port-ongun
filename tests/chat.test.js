require("./setup");
const { afterEach, beforeEach, test } = require("node:test");
const assert = require("node:assert/strict");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { RouterContext } = require("next/dist/shared/lib/router-context.shared-runtime");

let scripts;

beforeEach(() => {
  scripts = [];
  global.window = {};
  global.document = {
    createElement: () => ({ remove() {} }),
    head: { appendChild: (script) => scripts.push(script) },
  };
});

afterEach(() => {
  delete global.window;
  delete global.document;
  delete process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID;
});

/** The chat as built with this setting. It is read once, when the files load. */
const loadWith = (id) => {
  if (id) process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID = id;
  for (const file of ["../lib/chat.ts", "../components/ChatButton.tsx"]) delete require.cache[require.resolve(file)];
  const button = createElement(require("../components/ChatButton.tsx").default);
  const html = renderToStaticMarkup(createElement(RouterContext.Provider, { value: { pathname: "/" } }, button));
  return { ...require("../lib/chat.ts"), html };
};

test("the chat stays hidden and loads nothing until its setting exists", async () => {
  const { openChat, html } = loadWith();
  assert.equal(html, "");
  await openChat();
  assert.equal(scripts.length, 0);
});

test("the chat loads once, and only after a click", async () => {
  const { openChat, html } = loadWith("test-id");
  assert.ok(html.includes("Chat with me"));
  assert.equal(scripts.length, 0);

  const first = openChat();
  const second = openChat();
  assert.equal(scripts.length, 1);
  assert.equal(new URL(scripts[0].src).host, "client.crisp.chat");
  scripts[0].onload();
  await Promise.all([first, second]);
  assert.equal(window.CRISP_WEBSITE_ID, "test-id");
  assert.deepEqual(window.$crisp[0], ["do", "chat:open"]);
});

test("a chat that did not load is reported and can be tried again", async () => {
  const { openChat } = loadWith("test-id");
  const failed = openChat();
  scripts[0].onerror();
  await assert.rejects(failed);
  openChat();
  assert.equal(scripts.length, 2);
});
