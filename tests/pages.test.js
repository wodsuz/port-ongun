require("./setup");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { HeadManagerContext } = require("next/dist/shared/lib/head-manager-context.shared-runtime");
const { RouterContext } = require("next/dist/shared/lib/router-context.shared-runtime");

const { projects } = require("../data.ts");
const { ANSWERS } = require("../lib/answers.ts");
const { GLOSSARY } = require("../lib/glossary.ts");
const { SERVICE_PAGES } = require("../lib/services.ts");
const { ARTICLES, CONTACT_EMAIL, PAGES, SERVICES, shareImageOf, SITE_URL, SOCIAL_PROFILES } = require("../lib/site.ts");
const { pageDataOf } = require("../lib/pageData.ts");
const Breadcrumbs = require("../components/Breadcrumbs.tsx").default;
const Footer = require("../components/Footer.tsx").default;
const LanguageLink = require("../components/LanguageLink.tsx").default;
const Navbar = require("../components/Navbar.tsx").default;
const { Getday } = require("../components/getday.tsx");
const { langOf, otherVersionOf, versionsOf } = require("../lib/i18n.ts");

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

test("the numbers on both home pages are counted from the project list", () => {
  for (const pathname of ["/", "/tr"]) {
    const html = render(require(fileOf(pathname)).default, pathname);
    const shown = [...html.matchAll(/<dd[^>]*>(\d+)<\/dd>/g)].map((match) => Number(match[1]));
    assert.equal(shown.length, 4, pathname);
    assert.equal(shown[0], projects.length, pathname);
    assert.equal(shown[1], projects.filter((project) => project.deployed_url).length, pathname);
  }
});

test("guides link own projects as examples", () => {
  const examples = {
    "/resources/when-to-automate-a-task": [3, 10],
    "/resources/update-or-rebuild-a-website": [22],
    "/resources/company-website-guide": [9, 27, 13],
  };
  for (const [pathname, ids] of Object.entries(examples)) {
    const html = render(require(fileOf(pathname)).default, pathname);
    for (const id of ids) {
      const { deployed_url } = projects.find((project) => project.id === id);
      assert.ok(deployed_url && html.includes(`href="${deployed_url}"`), `${pathname}: project ${id}`);
    }
  }
});

test("the sitemap lists every public page", () => {
  const sitemap = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(listed.sort(), paths.map((pathname) => `${SITE_URL}${pathname}`).sort());
});

test("every page in the sitemap has the date of its last change", () => {
  const sitemap = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
  for (const [entry, loc] of sitemap.matchAll(/<url>\s*<loc>(.*?)<\/loc>[\s\S]*?<\/url>/g)) {
    const [, date] = entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/) ?? [];
    assert.ok(date && !Number.isNaN(Date.parse(date)), loc);
  }
});

test("llms.txt describes the site and links only pages that exist", () => {
  const text = fs.readFileSync(path.join(root, "public/llms.txt"), "utf8");
  // Git may use Windows line endings on this computer.
  assert.match(text, /^# .+\r?\n\r?\n> .+/);
  const links = [...text.matchAll(/\]\((.*?)\)/g)].map((match) => match[1].replace(SITE_URL, ""));
  assert.deepEqual(links.sort(), paths.filter((pathname) => pathname !== "/resources").sort());
});

test("the feed lists every guide, newest first", () => {
  const feed = fs.readFileSync(path.join(root, "public/feed.xml"), "utf8");
  const items = [...feed.matchAll(/<item>[\s\S]*?<\/item>/g)].map(([item]) => ({
    title: item.match(/<title>(.*?)<\/title>/)[1],
    path: item.match(/<link>(.*?)<\/link>/)[1].replace(SITE_URL, ""),
    date: Date.parse(item.match(/<pubDate>(.*?)<\/pubDate>/)[1]),
  }));
  assert.deepEqual(items.map((item) => item.path).sort(), [...ARTICLES].sort());
  for (const item of items) assert.equal(item.title, PAGES[item.path].name);
  assert.deepEqual(items.map(({ date }) => date), items.map(({ date }) => date).sort((a, b) => b - a));
});

test("every download on the press page exists", () => {
  const html = render(require(fileOf("/press")).default, "/press");
  const files = [...html.matchAll(/<a href="(\/[^"]+)" download/g)].map((match) => match[1]);
  assert.equal(files.length, 6);
  for (const file of files) assert.ok(fs.existsSync(path.join(root, "public", file)), file);
  assert.ok(html.includes(`mailto:${CONTACT_EMAIL}`));
});

test("the complete guide is linked from every page, and its chapter links work", () => {
  const guide = "/resources/company-website-guide";
  for (const pathname of ["/", "/tr"]) assert.ok(render(Footer, pathname).includes(`href="${guide}"`), pathname);

  const html = render(require(fileOf(guide)).default, guide);
  const chapters = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(chapters.length >= 10);
  for (const id of chapters) assert.ok(html.includes(`<h2 id="${id}"`), id);
});

test("the project brief can be downloaded and is a complete document", () => {
  const page = "/resources/project-brief-template";
  const [, file] = render(require(fileOf(page)).default, page).match(/<a href="([^"]+)" download/);
  const text = fs.readFileSync(path.join(root, "public", file), "latin1");
  assert.ok(text.startsWith("{\\rtf1"));
  // Every group that is opened has to be closed, or Word refuses the file. Other letters than ASCII break in it.
  assert.equal(text.split("{").length, text.split("}").length);
  assert.ok(/^[\x00-\x7f]*$/.test(text));
});

test("the glossary lists every word, and each word has its own page", () => {
  const html = render(require(fileOf("/glossary")).default, "/glossary");
  for (const [pathname, { name, example, seeAlso, more }] of Object.entries(GLOSSARY)) {
    assert.ok(html.includes(`href="${pathname}"`), pathname);
    assert.ok(PAGES[more] && seeAlso.every((other) => GLOSSARY[other] && other !== pathname), pathname);
    const page = render(require(fileOf(pathname)).default, pathname);
    assert.ok(page.includes(`>${name}</h1>`) && page.includes(example.split("'")[0]), pathname);
    assert.deepEqual(pageDataOf(pathname).map((item) => item["@type"]), ["BreadcrumbList", "DefinedTerm"]);
  }
});

test("security.txt has the contact address and has not expired", () => {
  const text = fs.readFileSync(path.join(root, "public/.well-known/security.txt"), "utf8");
  assert.ok(text.includes(`Contact: mailto:${CONTACT_EMAIL}`));
  // Fails once the date has passed: check the address, then set a date less than a year ahead.
  assert.ok(Date.parse(text.match(/^Expires: (.+)$/m)[1]) > Date.now());
});

test("every public page exists and shows its content", () => {
  for (const pathname of paths) {
    const page = require(fileOf(pathname)).default;
    assert.ok(render(page, pathname).length > 500, pathname);
  }
});

test("every public page has at least 120 words of its own in the HTML", () => {
  for (const pathname of paths) {
    const html = render(require(fileOf(pathname)).default, pathname);
    const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter((word) => /\p{L}/u.test(word));
    assert.ok(words.length >= 120, `${pathname}: ${words.length} words`);
  }
});

test("guides, services and main pages start with a short answer that can be quoted", () => {
  for (const pathname of [...ARTICLES, ...SERVICES]) assert.ok(ANSWERS[pathname], pathname);
  for (const [pathname, answer] of Object.entries(ANSWERS)) {
    const words = answer.split(/\s+/).length;
    assert.ok(words >= 15 && words <= 60, `${pathname}: ${words} words`);
    const html = render(require(fileOf(pathname)).default, pathname);
    const place = html.indexOf(answer.replace(/&/g, "&amp;").replace(/'/g, "&#x27;"));
    assert.ok(place >= 0 && !/<h2|<\/p>/.test(html.slice(0, place)), pathname);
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

const noPictures = !fs.existsSync(path.join(root, "public/images/share")) && "run npm run share-images first";

test("every public page has its own sharing picture of 1200 by 630", { skip: noPictures }, () => {
  for (const pathname of paths) {
    const picture = fs.readFileSync(path.join(root, "public", shareImageOf(pathname)));
    // Width and height are at a fixed place in every PNG file.
    assert.deepEqual([picture.readUInt32BE(16), picture.readUInt32BE(20)], [1200, 630], pathname);
  }
  assert.equal(new Set(paths.map(shareImageOf)).size, paths.length);
});

test("every link between pages leads to a page that exists", () => {
  for (const pathname of paths) {
    const html = render(require(fileOf(pathname)).default, pathname);
    const links = [...html.matchAll(/href="(\/[^"]*)"/g)].map((match) => match[1]);
    const others = new Set(links.filter((href) => href !== pathname));
    assert.ok(others.size >= 2, `${pathname} links ${others.size} other pages`);
    for (const href of links) {
      assert.ok(PAGES[href] || fs.existsSync(path.join(root, "public", href)), `${pathname} links ${href}`);
    }
  }
});

test("pages in two languages point to each other", () => {
  for (const pathname of paths.filter((item) => langOf(item) === "tr")) {
    const versions = versionsOf(pathname);
    assert.deepEqual(versions.map(({ lang }) => lang), ["en", "tr"], pathname);
    assert.equal(versions[1].path, pathname);
    assert.ok(PAGES[versions[0].path], pathname);
    assert.equal(otherVersionOf(pathname).path, versions[0].path);
    assert.equal(otherVersionOf(versions[0].path).path, pathname);
  }
  assert.deepEqual(versionsOf("/resume"), []);
  assert.deepEqual(otherVersionOf("/resume"), { lang: "tr", path: "/tr" });
});

test("language links in the head name both languages, and English as the default", () => {
  const languageLinksOf = (pathname) => {
    let tags = [];
    const value = { mountedInstances: new Set(), updateHead: (head) => (tags = head) };
    render(() => createElement(HeadManagerContext.Provider, { value }, createElement(Getday)), pathname);
    assert.ok(tags.some(({ props }) => props.rel === "canonical"), pathname);
    return tags.filter(({ props }) => props.hrefLang).map(({ props }) => [props.hrefLang, props.href]);
  };
  for (const pathname of paths) {
    const versions = versionsOf(pathname);
    const expected = versions.map(({ lang, path }) => [lang, `${SITE_URL}${path}`]);
    if (versions.length) expected.push(["x-default", `${SITE_URL}${versions[0].path}`]);
    assert.deepEqual(languageLinksOf(pathname).sort(), expected.sort(), pathname);
  }
});

test("menus, footer and language link lead to pages that exist, in the language of the page", () => {
  for (const pathname of ["/", "/tr"]) {
    const html = [Navbar, Footer, Breadcrumbs, LanguageLink].map((part) => render(part, pathname)).join("");
    for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) assert.ok(PAGES[href], href);
    assert.equal(html.includes("Hizmetler"), pathname === "/tr");
  }
  assert.ok(render(Breadcrumbs, "/tr/faq").includes('href="/tr"'));
});

test("every service page shows real projects", () => {
  assert.deepEqual(Object.keys(SERVICE_PAGES).sort(), [...SERVICES].sort());
  for (const [pathname, { projects: ids }] of Object.entries(SERVICE_PAGES)) {
    const html = render(require(fileOf(pathname)).default, pathname);
    assert.ok(ids.length > 0, pathname);
    for (const id of ids) {
      const project = projects.find((item) => item.id === id);
      assert.ok(project && html.includes(project.name), `${pathname}: project ${id}`);
    }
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
