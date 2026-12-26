export interface IServicePage {
  intro: string;
  sections: { title: string; text?: string; list?: string[] }[];
  /** The ids of matching projects in data.ts. */
  projects: number[];
  guide: string;
}

/** The content of the pages under /services. Their names, titles and descriptions are in lib/site.ts. */
export const SERVICE_PAGES: Record<string, IServicePage> = {
  "/services/company-websites": {
    intro:
      "A company website has a simple job: show what you offer, make people trust it, and make it easy to get in touch. I build these sites with Next.js, TypeScript and Tailwind CSS, so they load fast and work on phones as well as on large screens.",
    sections: [
      {
        title: "What such a website usually needs",
        list: [
          "A clear first screen that says what the company does and for whom",
          "Pages for products or services, with your own pictures and texts",
          "Contact details that are easy to find on every page",
          "Titles, descriptions and a sitemap, so search engines can list each page",
          "More than one language, if you sell abroad",
        ],
      },
      {
        title: "When a ready-made website builder is enough",
        text: "If you need a few pages of text and pictures and want to change them yourself every week, a website builder can be the cheaper choice. A custom site makes sense when the catalogue, the design or a connection to another system does not fit into a template.",
      },
    ],
    projects: [2, 9, 27, 13, 14, 23, 11],
    guide: "/resources/update-or-rebuild-a-website",
  },
  "/services/web-apps-and-dashboards": {
    intro:
      "When a team works in too many spreadsheets, a web app can bring the data and the daily steps into one place. I build web apps and dashboards with React, Next.js and TypeScript, and connect them to the APIs of the systems you already use.",
    sections: [
      {
        title: "Good reasons to build one",
        list: [
          "Several people edit the same list and overwrite each other",
          "Someone prepares the same report by hand every month",
          "Customers or partners need their own sign-in to see their data",
          "The tool you pay for covers only part of the job",
        ],
      },
      {
        title: "What to decide first",
        text: "Decide who may see and change what, which system holds the correct data, and which single task the first version must solve. These three answers shape the whole app. Charts and extra screens can follow later.",
      },
      {
        title: "What I know from the support side",
        text: "I also work as a Senior Customer Support Engineer and use tools like HubSpot, Salesforce, Slack and LiveChat with clients. That work shows where people get stuck in an app, which helps when I plan screens and messages.",
      },
    ],
    projects: [5, 12, 7, 6],
    guide: "/resources/prepare-a-web-project",
  },
  "/services/online-shops-and-marketplaces": {
    intro:
      "An online shop sells your own products. A marketplace lets many sellers offer theirs. They look alike to a buyer, but a marketplace needs far more behind the scenes. I build both kinds of front end with React and Next.js and connect them to a payment provider.",
    sections: [
      {
        title: "Shop or marketplace?",
        list: [
          "A shop needs products, stock, a cart, checkout, delivery and returns",
          "A marketplace also needs seller accounts, rules for sellers, and a way to split and pay out money",
          "A marketplace needs enough sellers and buyers at the same time, so start with one narrow category",
        ],
      },
      {
        title: "Payments",
        text: "Card details should go straight to a payment provider and never touch your own server. Which provider fits depends on your country, your currency and whether you must pay out to sellers. Check that before the design starts, because it can change the checkout. For Boxorn, the checkout uses Iyzico.",
      },
      {
        title: "When a standard shop system is the better choice",
        text: "If you sell a normal range of your own products, a standard shop system is often quicker to start with. Custom work pays off when the way you sell does not fit into it.",
      },
    ],
    projects: [8, 17],
    guide: "/resources/prepare-a-web-project",
  },
  "/services/browser-automation": {
    intro:
      "Browser automation lets a program do the clicking, copying and form filling that a person does today. I build these tools with Python and Selenium or as a browser extension, and use an official API instead wherever one exists.",
    sections: [
      {
        title: "Tasks that fit well",
        list: [
          "Moving data between two systems that have no connection",
          "Filling in the same form many times with different data",
          "Collecting the same figures from the same pages for a report",
          "Checking pages for a change and telling you about it",
        ],
      },
      {
        title: "Tasks that do not fit",
        text: "Leave a task to a person when every case is different, when a mistake would be expensive, or when the website forbids automated use in its terms. Websites can also change without notice, so a browser tool needs someone who looks after it.",
      },
      {
        title: "How to know if it pays off",
        text: "Compare the hours the task takes in a year with the hours to build the tool and keep it working. Often only the most boring part of a task is worth automating.",
      },
    ],
    projects: [3, 22, 25, 10, 24],
    guide: "/resources/when-to-automate-a-task",
  },
  "/services/web3-apps": {
    intro:
      "A Web3 app is a web app that talks to a blockchain through the visitor's own wallet. I have worked on MetaMask flows, helper scripts for play-to-earn games, and ERC-20 and ERC-721 token integrations as a JavaScript and full-stack developer.",
    sections: [
      {
        title: "Parts I can help with",
        list: [
          "The website or app around a token or collection, built with Next.js and TypeScript",
          "Connecting a wallet such as MetaMask and showing clearly what the visitor signs",
          "Reading and calling existing ERC-20 and ERC-721 contracts through their ABI",
        ],
      },
      {
        title: "What visitors need to see",
        text: "Every blockchain action costs a fee, takes time and usually cannot be undone. A good app says so before the wallet opens, shows that a transaction is still waiting, and explains in plain words what went wrong when it fails.",
      },
      {
        title: "Do you need a blockchain?",
        text: "If one company runs the service and keeps the records anyway, a normal database is simpler, faster and cheaper. A blockchain makes sense when people should own something without depending on you. Rules for tokens differ by country, so get legal advice before you sell any.",
      },
    ],
    projects: [4],
    guide: "/resources/prepare-a-web-project",
  },
};
