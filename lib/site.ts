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
 * Add new pages to public/sitemap.xml as well.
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
  "/resources": {
    name: "Resources",
    title: "Web Project & Automation Guides – Ongun Demirağ",
    description:
      "Short practical guides for planning a web project, deciding what to automate, and choosing between updating and rebuilding a website.",
  },
  "/resources/prepare-a-web-project": {
    name: "What to prepare before you hire a web developer",
    title: "What to Prepare Before You Hire a Web Developer",
    description:
      "Six points to write down before you ask a web developer for a quote: goal, users, must-haves, what you already have, limits and life after launch.",
  },
  "/resources/when-to-automate-a-task": {
    name: "When is it worth automating a task?",
    title: "When Is It Worth Automating a Task?",
    description:
      "How to decide whether a repeated computer task should be automated: time saved, fixed steps, official connections, website rules and failures.",
  },
  "/resources/update-or-rebuild-a-website": {
    name: "Should you update or rebuild your website?",
    title: "Should You Update or Rebuild Your Website?",
    description:
      "Clear signs that a website only needs an update, signs that it needs a rebuild, and what to protect before you replace an old site.",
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
};

export const ARTICLES = Object.keys(PAGES).filter((path) => path.startsWith("/resources/"));

const RELATED: Record<string, string[]> = {
  "/": ["/projects", "/resume", "/faq", "/contact"],
  "/projects": ["/resume", "/resources/when-to-automate-a-task", "/faq", "/contact"],
  "/resume": ["/projects", "/faq", "/contact"],
  "/contact": ["/faq", "/resources/prepare-a-web-project", "/projects"],
  "/faq": ["/resources/prepare-a-web-project", "/projects", "/contact"],
  "/resources": ["/projects", "/faq", "/contact"],
  "/privacy": ["/terms", "/contact"],
  "/terms": ["/privacy", "/contact"],
};

/** Pages worth reading after this one. An article leads to the other articles. */
export const relatedTo = (pathname: string) =>
  RELATED[pathname] ?? [...ARTICLES.filter((path) => path !== pathname), "/contact"];

/** The way from the home page to this page. Empty on the home page and on pages that are not public. */
export const breadcrumbsOf = (pathname: string) => {
  if (pathname === "/" || !PAGES[pathname]) return [];
  const steps = [{ name: "Home", path: "/" }];
  if (ARTICLES.includes(pathname)) steps.push({ name: PAGES["/resources"].name, path: "/resources" });
  return [...steps, { name: PAGES[pathname].name, path: pathname }];
};
