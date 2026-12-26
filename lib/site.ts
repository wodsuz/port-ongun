import { GLOSSARY, TERMS } from "./glossary";
import { langOf, textsOf } from "./i18n";

export const SITE_URL = "https://www.ongundemirag.com";
export const CONTACT_EMAIL = "ongun@ongundemirag.com";

export const SOCIAL_PROFILES = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/ongun-demirag" },
  { name: "GitHub", url: "https://github.com/wodsuz" },
  { name: "HackerRank", url: "https://www.hackerrank.com/wodsuz" },
  { name: "Vercel", url: "https://vercel.com/wodsuz" },
];

export const DESCRIPTION =
  "Ongun Demirağ — Software & web developer in Poland. 7+ years building full-stack products, automation tools and Web3 apps with Next.js, React and Python.";

/**
 * Every public page: its short name, and its own title and description, so search engines list all of them.
 * Add new pages to public/sitemap.xml and public/llms.txt as well (guides also to public/feed.xml), and update a page's lastmod date there when its content changes.
 */
export const PAGES: Record<string, { name: string; title: string; description: string }> = {
  "/": {
    name: "About",
    title: "Ongun Demirağ – Software & Web Developer",
    description: DESCRIPTION,
  },
  "/projects": {
    name: "Projects",
    title: "Projects by Ongun Demirağ – Web Apps & Automation",
    description:
      "Web apps, marketplaces, SaaS products and automation tools built by Ongun Demirağ with Next.js, React, TypeScript and Python.",
  },
  "/resume": {
    name: "Resume",
    title: "Ongun Demirağ – Resume, Experience & Skills",
    description:
      "Resume of Ongun Demirağ: education in electrical engineering and mechatronics, software and web development experience, languages, frameworks and tools.",
  },
  "/contact": {
    name: "Contact",
    title: "Contact Ongun Demirağ",
    description:
      "Contact Ongun Demirağ, software and web developer in Poland, by email or LinkedIn about a website, web app or automation project.",
  },
  "/faq": {
    name: "FAQ",
    title: "Questions Before a Web Project – Ongun Demirağ",
    description:
      "Answers to common questions before a web or automation project: what I build, technologies, cost, how to start, existing websites and remote work.",
  },
  "/services": {
    name: "Services",
    title: "Web Development & Automation Services – Ongun Demirağ",
    description:
      "Company websites, web apps, online shops, browser automation and Web3 apps: what each kind of project needs, with real examples by Ongun Demirağ.",
  },
  "/services/company-websites": {
    name: "Company websites",
    title: "Company Websites with Next.js – Ongun Demirağ",
    description:
      "What a company website needs, when a website builder is enough, and seven company sites built with Next.js as real examples.",
  },
  "/services/web-apps-and-dashboards": {
    name: "Web apps and dashboards",
    title: "Custom Web Apps & Dashboards – Ongun Demirağ",
    description:
      "When a custom web app beats spreadsheets, what to decide before it is built, and real dashboards and apps made with React and Next.js.",
  },
  "/services/online-shops-and-marketplaces": {
    name: "Online shops and marketplaces",
    title: "Online Shop & Marketplace Development – Ongun Demirağ",
    description:
      "The difference between an online shop and a marketplace, what payments need, when a standard shop system is enough, and real examples.",
  },
  "/services/browser-automation": {
    name: "Browser automation",
    title: "Browser Automation with Python & Selenium – Ongun Demirağ",
    description:
      "Which browser tasks a program can take over, which ones it should not, and real automation tools built with Python, Selenium and extensions.",
  },
  "/services/web3-apps": {
    name: "Web3 apps",
    title: "Web3 App Development, MetaMask & NFT – Ongun Demirağ",
    description:
      "Websites and apps that connect to MetaMask and ERC-20 or ERC-721 tokens: what visitors need to see, and when a normal database is better.",
  },
  "/resources": {
    name: "Resources",
    title: "Web Project & Automation Guides – Ongun Demirağ",
    description:
      "Short practical guides for planning a web project, deciding what to automate, and choosing between updating and rebuilding a website.",
  },
  "/resources/company-website-guide": {
    name: "The complete guide to a company website",
    title: "Company Website: The Complete Guide for Small Firms",
    description:
      "Plan a company website from the first idea to upkeep: goal, pages, technical products, costs, choosing a developer, texts, search and launch.",
  },
  "/resources/prepare-a-web-project": {
    name: "What to prepare before you hire a web developer",
    title: "What to Prepare Before You Hire a Web Developer",
    description:
      "Six points to write down before you ask a web developer for a quote: goal, users, must-haves, what you already have, limits and life after launch.",
  },
  "/resources/project-brief-template": {
    name: "Free project brief template",
    title: "Free Website Project Brief Template for Word",
    description:
      "Free template to describe a website or web app to a developer: goal, users, must-haves, date and budget. Opens in Word, no email address needed.",
  },
  "/resources/when-to-automate-a-task": {
    name: "When is it worth automating a task?",
    title: "When Is It Worth Automating a Task?",
    description:
      "How to decide whether a repeated computer task should be automated: time saved, fixed steps, official connections, website rules and failures.",
  },
  "/resources/automation-time-calculator": {
    name: "Automation time calculator",
    title: "Free Automation Time Calculator: Is It Worth It?",
    description:
      "Free calculator without an account: enter how long a repeated task takes and see the hours a year, the time saved and when automating it pays back.",
  },
  "/resources/update-or-rebuild-a-website": {
    name: "Should you update or rebuild your website?",
    title: "Should You Update or Rebuild Your Website?",
    description:
      "Clear signs that a website only needs an update, signs that it needs a rebuild, and what to protect before you replace an old site.",
  },
  "/glossary": {
    name: "Glossary",
    title: "Web Glossary in Simple Words – Ongun Demirağ",
    description:
      "Twelve words from web projects in simple language, each with an example: API, CMS, CRM, domain name, hosting, redirect, sitemap and more.",
  },
  // The words themselves are in lib/glossary.ts.
  ...Object.fromEntries(
    Object.entries(GLOSSARY).map(([path, { name, question, description }]) => [
      path,
      { name, title: `${question} – Ongun Demirağ`, description },
    ])
  ),
  "/press": {
    name: "Press kit",
    title: "Press Kit – Ongun Demirağ",
    description:
      "Press kit for journalists: short description, facts, portrait, logo and project screenshots of Ongun Demirağ to download, and an email contact.",
  },
  "/privacy": {
    name: "Privacy policy",
    title: "Privacy Policy – Ongun Demirağ",
    description:
      "Which data ongundemirag.com uses, why it is used, who receives it, and how to ask for your data to be shown, corrected or deleted.",
  },
  "/terms": {
    name: "Terms of use",
    title: "Terms of Use – Ongun Demirağ",
    description:
      "Terms for using ongundemirag.com: what the website is for, how you may use its content, links to other websites, and liability.",
  },
  // Turkish pages. lib/i18n.ts connects them to the English ones.
  "/tr": {
    name: "Hakkımda",
    title: "Ongun Demirağ – Yazılım ve Web Geliştirici",
    description:
      "Ongun Demirağ, Polonya'da yaşayan yazılım ve web geliştirici. Next.js, React ve Python ile web siteleri, uygulamalar ve otomasyon araçları geliştiriyor.",
  },
  "/tr/services": {
    name: "Hizmetler",
    title: "Web Geliştirme ve Otomasyon Hizmetleri – Ongun Demirağ",
    description:
      "Kurumsal web siteleri, web uygulamaları, online mağazalar, tarayıcı otomasyonu ve Web3 uygulamaları: her proje türü için gerekenler ve gerçek örnekler.",
  },
  "/tr/faq": {
    name: "Sık sorulan sorular",
    title: "Web Projesi Öncesi Sorular – Ongun Demirağ",
    description:
      "Web veya otomasyon projesi öncesinde sık sorulan sorular: proje türleri, teknolojiler, maliyet, başlangıç, mevcut siteler ve uzaktan çalışma.",
  },
  "/tr/contact": {
    name: "İletişim",
    title: "Ongun Demirağ ile İletişim",
    description:
      "Web sitesi, web uygulaması veya otomasyon projeniz için yazılım ve web geliştirici Ongun Demirağ'a e-posta veya LinkedIn üzerinden ulaşın.",
  },
};

export const ARTICLES = Object.keys(PAGES).filter((path) => path.startsWith("/resources/"));
export const SERVICES = Object.keys(PAGES).filter((path) => path.startsWith("/services/"));

/** The picture shown when a page is shared. scripts/share-images.js draws it. */
export const shareImageOf = (pathname: string) =>
  `/images/share/${pathname === "/" ? "home" : pathname.slice(1).replace(/\//g, "-")}.png`;

/** The words on that picture. The name is already below them. */
export const shareTitleOf = (pathname: string) => PAGES[pathname].title.replace(" – Ongun Demirağ", "");

const HOME_PAGES = ["/", "/tr"];

/** The page above this one, such as /resources for an article. Undefined when only a home page is above it. */
export const parentOf = (pathname: string) => {
  const parent = pathname.slice(0, pathname.lastIndexOf("/"));
  return PAGES[parent] && !HOME_PAGES.includes(parent) ? parent : undefined;
};

const RELATED: Record<string, string[]> = {
  "/": ["/services", "/projects", "/resume", "/resources/company-website-guide", "/faq", "/contact"],
  "/projects": ["/services", "/resume", "/resources/when-to-automate-a-task", "/faq", "/contact"],
  "/services": ["/projects", "/resources/company-website-guide", "/resources", "/faq", "/contact"],
  "/resume": ["/projects", "/faq", "/contact"],
  "/contact": ["/faq", "/resources/prepare-a-web-project", "/resources/project-brief-template", "/projects"],
  "/faq": ["/resources/company-website-guide", "/resources/prepare-a-web-project", "/projects", "/contact"],
  "/resources": ["/glossary", "/projects", "/faq", "/contact"],
  "/glossary": ["/resources", "/resources/company-website-guide", "/faq", "/contact"],
  "/press": ["/projects", "/resume", "/contact"],
  "/privacy": ["/terms", "/contact"],
  "/terms": ["/privacy", "/contact"],
  "/tr": ["/tr/services", "/tr/faq", "/tr/contact"],
  "/tr/services": ["/tr", "/tr/faq", "/tr/contact"],
  "/tr/faq": ["/tr", "/tr/services", "/tr/contact"],
  "/tr/contact": ["/tr", "/tr/services", "/tr/faq"],
};

/** Pages worth reading after this one. An article leads to the other articles, a service to the other services. */
export const relatedTo = (pathname: string) => {
  // A word links similar words in its text already.
  if (TERMS.includes(pathname)) return ["/glossary", "/resources/company-website-guide", "/contact"];
  const siblings = SERVICES.includes(pathname) ? SERVICES : ARTICLES;
  return RELATED[pathname] ?? [...siblings.filter((path) => path !== pathname), "/contact"];
};

/** The way from the home page to this page. Empty on the home page and on pages that are not public. */
export const breadcrumbsOf = (pathname: string) => {
  if (HOME_PAGES.includes(pathname) || !PAGES[pathname]) return [];
  const steps = [{ name: textsOf(pathname).home, path: langOf(pathname) === "tr" ? "/tr" : "/" }];
  const parent = parentOf(pathname);
  if (parent) steps.push({ name: PAGES[parent].name, path: parent });
  return [...steps, { name: PAGES[pathname].name, path: pathname }];
};
