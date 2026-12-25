require("./setup");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { RouterContext } = require("next/dist/shared/lib/router-context.shared-runtime");

const { PAGES, SITE_URL, SOCIAL_PROFILES } = require("../lib/site.ts");
const { pageDataOf } = require("../lib/pageData.ts");
const Breadcrumbs = require("../components/Breadcrumbs.tsx").default;
const Footer = require("../components/Footer.tsx").default;

const root = path.join(__dirname, "..");
const paths = Object.keys(PAGES);

/** The HTML of a component as shown on the given page. */
const render = (component, pathname = "/", props = {}) =>
  renderToStaticMarkup(
    createElement(
      RouterContext.Provider,
      { value: { pathname, route: pathname, asPath: pathname, query: {}, prefetch: async () => {} } },
      createElement(component, props)
    )
  );

const fileOf = (pathname) => {
  const base = path.join(root, "pages", pathname === "/" ? "index" : pathname);
  return [`${base}.tsx`, path.join(base, "index.tsx")].find((file) => fs.existsSync(file));
};

test("the sitemap lists every public page", () => {
  const sitemap = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(listed.sort(), paths.map((pathname) => `${SITE_URL}${pathname}`).sort());
});

test("every public page exists and shows its content", () => {
  for (const pathname of paths) {
    const page = require(fileOf(pathname)).default;
    assert.ok(render(page, pathname).length > 500, pathname);
  }
});

test("every public page has its own title, and a description of 50 to 170 characters", () => {
  for (const [pathname, { description }] of Object.entries(PAGES)) {
    assert.ok(description.length >= 50 && description.length <= 170, `${pathname}: ${description.length}`);
  }
  assert.equal(new Set(Object.values(PAGES).map(({ title }) => title)).size, paths.length);
});

test("every public page can be shared with its own address", () => {
  for (const pathname of paths) {
    const html = render(require(fileOf(pathname)).default, pathname);
    const url = encodeURIComponent(`${SITE_URL}${pathname}`);
    assert.ok(html.includes(`share-offsite/?url=${url}"`), pathname);
  }
});

test("every link between pages leads to a page that exists", () => {
  for (const pathname of paths) {
    const html = render(require(fileOf(pathname)).default, pathname);
    const links = [...html.matchAll(/href="(\/[^"]*)"/g)].map((match) => match[1]);
    const others = new Set(links.filter((href) => href !== pathname));
    assert.ok(others.size >= 2, `${pathname} links ${others.size} other pages`);
    for (const href of links) assert.ok(PAGES[href], `${pathname} links ${href}`);
  }
});

test("breadcrumb and question data match what the page shows", () => {
  const typesOf = (pathname) => pageDataOf(pathname).map((item) => item["@type"]);
  assert.deepEqual(typesOf("/"), []);
  assert.deepEqual(typesOf("/payment"), []);
  assert.deepEqual(typesOf("/faq"), ["BreadcrumbList", "FAQPage"]);

  const article = "/resources/prepare-a-web-project";
  const [{ itemListElement }] = pageDataOf(article);
  const shown = render(Breadcrumbs, article);
  assert.equal(itemListElement.length, 3);
  for (const { name } of itemListElement) assert.ok(shown.includes(name), name);

  const faq = render(require(fileOf("/faq")).default, "/faq");
  for (const { name, acceptedAnswer } of pageDataOf("/faq")[1].mainEntity) {
    assert.ok(faq.includes(name) && faq.includes(acceptedAnswer.text), name);
  }
});

test("the error pages lead back to the home page", () => {
  for (const pathname of ["/404", "/500"]) {
    const html = render(require(fileOf(pathname)).default, pathname);
    assert.ok(html.includes('href="/"'), pathname);
  }
});

test("the footer links the help and legal pages and the social profiles", () => {
  const html = render(Footer);
  const pages = ["/contact", "/faq", "/resources", "/privacy", "/terms"];
  for (const href of [...pages,...SOCIAL_PROFILES.map(({ url }) => url)]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
});
