interface IPlan {
  /** The service page that explains this kind of work. */
  path: string;
  /** Written the way visitors see it, with the currency. Read when the site is built. */
  price?: string;
  forWhom: string;
  includes: string[];
}

const ALL_PLANS: IPlan[] = [
  {
    path: "/services/company-websites",
    price: process.env.NEXT_PUBLIC_PRICE_COMPANY_WEBSITE,
    forWhom: "Companies that want to show what they offer and make it easy to get in touch",
    includes: [
      "A first screen that says what the company does and for whom",
      "Pages for your products or services, with your own pictures and texts",
      "Contact details on every page",
      "Titles, descriptions and a sitemap for search engines",
    ],
  },
  {
    path: "/services/web-apps-and-dashboards",
    price: process.env.NEXT_PUBLIC_PRICE_WEB_APP,
    forWhom: "Teams that work in too many spreadsheets, or whose customers need their own sign-in",
    includes: [
      "A first version that solves one main task",
      "Sign-in, and rules for who may see and change what",
      "A connection to a system you already use, if it has an API",
    ],
  },
  {
    path: "/services/browser-automation",
    price: process.env.NEXT_PUBLIC_PRICE_AUTOMATION,
    forWhom: "People who repeat the same steps on a website or between two systems",
    includes: [
      "One task with fixed steps, as a Python tool or a browser extension",
      "An official API instead of clicks, wherever one exists",
      "A message when something fails, and a way to do the job by hand",
    ],
  },
];

/** Only plans with a price are shown, so nothing appears until Ongun has decided on one. */
export const PLANS = ALL_PLANS.filter(({ price }) => price?.trim());
