export interface ITerm {
  name: string;
  /** The question people search for. Used as the page title. */
  question: string;
  /** The answer in 15 to 60 words. Shown first, and given to search engines in the same words. */
  definition: string;
  /** For search results, 50 to 170 characters. */
  description: string;
  example: string;
  /** What someone who plans a project should do with this knowledge. */
  advice: string;
  seeAlso: string[];
  /** A guide or service page that goes further. */
  more: string;
}

/** The pages under /glossary. Each one also needs a small file in pages/glossary. */
export const GLOSSARY: Record<string, ITerm> = {
  "/glossary/api": {
    name: "API",
    question: "What Is an API?",
    definition:
      "An API is a door that a program opens for other programs. Through it, two systems can exchange data directly, without a person copying it and without clicking through web pages.",
    description: "API explained in simple words: how two programs exchange data, an example from daily work, and what to ask before you connect systems.",
    example:
      "Someone fills in the contact form on your website. The website sends the name and the question through the API of your customer database, and the new contact appears there at once. Nobody has to type it again.",
    advice:
      "Before you plan a connection, ask the maker of each system three things: is there an API, does your plan include it, and what does it cost? A connection through an API breaks less often than a script that works in a browser.",
    seeAlso: ["/glossary/browser-automation", "/glossary/crm"],
    more: "/resources/when-to-automate-a-task",
  },
  "/glossary/browser-automation": {
    name: "Browser automation",
    question: "What Is Browser Automation?",
    definition:
      "Browser automation means that a program uses a website the way a person does: it opens pages, clicks, copies text and fills in forms. It is useful when a website has no official connection for other programs.",
    description: "Browser automation explained in simple words: what such a program does, an example, and when an official connection is the better choice.",
    example:
      "Every morning someone opens ten pages, copies one figure from each and puts them into a table. A small program can open the same pages, collect the figures and save the table before work starts.",
    advice:
      "Check the terms of the website first, because some forbid automated use. Plan for changes as well: when the website moves a button, the program needs a repair. If there is an API, use it instead.",
    seeAlso: ["/glossary/api"],
    more: "/services/browser-automation",
  },
  "/glossary/cms": {
    name: "CMS",
    question: "What Is a CMS?",
    definition:
      "A CMS, short for content management system, is the part of a website where people change texts and pictures without touching code. You sign in, edit a page like a document, and publish it.",
    description: "CMS explained in simple words: how people edit a website without code, an example, and how to find out whether you need one.",
    example:
      "A colleague signs in, opens the page about a product, replaces the photo and corrects a number. After one click the new version is online, and the design stays the same.",
    advice:
      "Ask who will really edit the site, and how often. If texts change twice a year, a CMS adds updates and passwords for little use. If someone writes every week, it saves a message to the developer each time.",
    seeAlso: ["/glossary/hosting", "/glossary/web-app"],
    more: "/resources/company-website-guide",
  },
  "/glossary/crm": {
    name: "CRM",
    question: "What Is a CRM?",
    definition:
      "A CRM, short for customer relationship management system, is a shared place for everything about your customers: contacts, messages, offers and next steps. HubSpot and Salesforce are well-known examples.",
    description: "CRM explained in simple words: one shared place for contacts, messages and offers, with an example and advice for your website.",
    example:
      "A customer calls while your colleague is on holiday. You open the CRM, see the last offer and the open question, and can answer without searching through someone else's inbox.",
    advice:
      "If you already use a CRM, name it when you ask for a website, so the forms can send new contacts straight into it. If you do not, first agree on how your team handles enquiries. Software cannot decide that.",
    seeAlso: ["/glossary/api", "/glossary/web-app"],
    more: "/services/web-apps-and-dashboards",
  },
  "/glossary/crypto-wallet": {
    name: "Crypto wallet",
    question: "What Is a Crypto Wallet?",
    definition:
      "A crypto wallet is an app that keeps the secret keys a person needs to use a blockchain. It does not hold the coins or tokens themselves. It proves that they belong to that person and signs each action. MetaMask is one example.",
    description: "Crypto wallet explained in simple words: what it keeps, how a website uses it to ask for a signature, and what visitors should know.",
    example:
      "A visitor connects a wallet to a website and wants to receive a token. The wallet opens, shows what will happen and what fee it costs, and nothing is done until the visitor confirms.",
    advice:
      "A website never needs the secret recovery phrase of a wallet, so never ask for it and never type yours into a page. If you plan an app with wallets, explain each signature in plain words before the wallet opens.",
    seeAlso: ["/glossary/smart-contract"],
    more: "/services/web3-apps",
  },
  "/glossary/domain-name": {
    name: "Domain name",
    question: "What Is a Domain Name?",
    definition:
      "A domain name is the address people type to reach a website, such as ongundemirag.com. You rent it, usually for a year at a time, from a company called a registrar. Email addresses can use the same name.",
    description: "Domain name explained in simple words: the address of a website, who should own it, and how not to lose it by accident.",
    example:
      "A company moves its website to a new provider. The domain name stays the same and simply points to the new place, so customers notice nothing.",
    advice:
      "Register the name for your own company, with an email address that will still work in five years. Turn on automatic renewal, and write down who can sign in. If a former supplier owns the name, solve that before you start a new website.",
    seeAlso: ["/glossary/hosting", "/glossary/redirect"],
    more: "/resources/prepare-a-web-project",
  },
  "/glossary/hosting": {
    name: "Hosting",
    question: "What Is Web Hosting?",
    definition:
      "Hosting is the place where the files of a website are stored and sent to visitors. The domain name is the address, and the hosting is the building at that address. You can change one and keep the other.",
    description: "Web hosting explained in simple words: how it differs from a domain name, an example, and what to check before you choose a provider.",
    example:
      "Someone types your address. The domain name says which computer is responsible, that computer sends the page, and the browser shows it. If the hosting stops, the address still exists but the page stays empty.",
    advice:
      "Open the hosting account in your company's name. Ask where the data is stored, whether copies are made every day, and whom to call when the site is down. A small company website rarely needs an expensive plan.",
    seeAlso: ["/glossary/domain-name", "/glossary/cms"],
    more: "/resources/company-website-guide",
  },
  "/glossary/redirect": {
    name: "Redirect",
    question: "What Is a Redirect?",
    definition:
      "A redirect sends visitors from an old web address to a new one by itself. It works like mail forwarding after you move house, and it also tells search engines where a page has gone.",
    description: "Redirect explained in simple words: how old web addresses lead to new pages, an example, and why a new website needs a list of them.",
    example:
      "Your old site had a page called /products.html, and the new one uses /products. With a redirect, an old link in an email or on another website still opens the right page instead of an error.",
    advice:
      "Before a new website goes online, list every old address and the new page it should lead to. Do not send all of them to the home page, because visitors then have to search again. Keep the redirects for years.",
    seeAlso: ["/glossary/domain-name", "/glossary/sitemap"],
    more: "/resources/update-or-rebuild-a-website",
  },
  "/glossary/responsive-design": {
    name: "Responsive design",
    question: "What Is Responsive Design?",
    definition:
      "Responsive design means that one website adapts to the screen it is shown on. On a phone, columns move below each other and buttons stay large enough for a thumb. There is no separate mobile version.",
    description: "Responsive design explained in simple words: one website for phones and large screens, an example, and a quick test for your own site.",
    example:
      "On a computer, a product page shows the photo on the left and a table on the right. On a phone, the same page shows the photo first and the table below it, without zooming.",
    advice:
      "Test your site on a real phone, not only in a small window. Try to read a table, open the menu and send the form with one hand. If one of these fails, start there.",
    seeAlso: ["/glossary/cms", "/glossary/web-app"],
    more: "/services/company-websites",
  },
  "/glossary/sitemap": {
    name: "Sitemap",
    question: "What Is a Sitemap?",
    definition:
      "A sitemap is a file that lists the pages of a website for search engines, often with the date of the last change. Visitors normally never see it. It helps search engines find pages, but it does not improve their place in the results.",
    description: "Sitemap explained in simple words: a list of your pages for search engines, an example, and how to check that yours is correct.",
    example:
      "You publish a page about a new product. The sitemap gets one more line with its address and date, so a search engine can find the page even before other pages link to it.",
    advice:
      "Add /sitemap.xml to your address and see whether a list appears. It should contain every page you want people to find, and none that is private or gone. You can send it to Google in the free tool Search Console.",
    seeAlso: ["/glossary/redirect", "/glossary/domain-name"],
    more: "/resources/company-website-guide",
  },
  "/glossary/smart-contract": {
    name: "Smart contract",
    question: "What Is a Smart Contract?",
    definition:
      "A smart contract is a small program stored on a blockchain. It follows fixed rules, for example who owns a token and how it can be passed on. Everyone can check what it did, and nobody can quietly change its records.",
    description: "Smart contract explained in simple words: a program on a blockchain with fixed rules, an example, and what to check before you use one.",
    example:
      "An NFT collection uses a smart contract that follows the ERC-721 standard. When someone sells a piece, the contract records the new owner, and every wallet and website that reads it shows the same result.",
    advice:
      "A mistake in a smart contract is hard to repair once it is in use, so let an independent expert check it first. It is also not automatically a contract in the legal sense. Ask a lawyer when money or rights depend on it.",
    seeAlso: ["/glossary/crypto-wallet"],
    more: "/services/web3-apps",
  },
  "/glossary/web-app": {
    name: "Web app",
    question: "What Is a Web App?",
    definition:
      "A web app is a program that runs in the browser. A website mainly shows information, while a web app lets people do something with their own data, such as sign in, enter orders or see a report.",
    description: "Web app explained in simple words: how it differs from a website, an example, and when a spreadsheet is still good enough.",
    example:
      "A company website shows opening hours and products. The dashboard where the sales team enters orders and sees this month's numbers is a web app. Both open in the same browser.",
    advice:
      "Start with the one task that costs the most time today, and leave everything else for later. If two people share a simple list, a spreadsheet is fine. A web app pays off when many people, roles or systems are involved.",
    seeAlso: ["/glossary/api", "/glossary/crm"],
    more: "/services/web-apps-and-dashboards",
  },
};

export const TERMS = Object.keys(GLOSSARY);
