import { GLOSSARY } from "./glossary";

/**
 * The short, exact answer at the top of a page. It has to make sense on its own when someone quotes it.
 * Every guide and service page needs one of 15 to 60 words.
 */
export const ANSWERS: Record<string, string> = {
  "/": "I am Ongun Demirağ, a software and web developer based in Poland. I build company websites, web apps, marketplaces and automation tools, and work remotely with teams in Europe and the USA.",
  "/resume":
    "Ongun Demirağ has worked as a freelance web engineer since 2018 and as a Senior Customer Support Engineer at Web Scribble since January 2023, and holds an MSc in Mechatronics, Robotics and Automation Engineering.",
  "/contact":
    "The best way to reach Ongun Demirağ is an email to ongun@ongundemirag.com. Describe what you want to build, fix or automate, and ask for a quote.",
  "/faq":
    "Ongun Demirağ builds websites, web apps and automation tools from Poland and works remotely in English. There is no fixed price list: a project starts with an email, and the scope is agreed before any work starts.",
  "/services":
    "Ongun Demirağ offers five kinds of work: company websites, web apps and dashboards, online shops and marketplaces, browser automation, and Web3 apps.",
  "/services/company-websites":
    "A company website needs a first screen that says what the company does, pages for its products or services, and contact details on every page. A website builder is enough for a few simple pages. A custom site fits when a catalogue or a connection to another system is needed.",
  "/services/web-apps-and-dashboards":
    "A custom web app is worth it when several people work on the same data, when reports are made by hand, or when customers need their own sign-in. Otherwise a shared spreadsheet is often enough.",
  "/services/online-shops-and-marketplaces":
    "In an online shop, one company sells its own products. In a marketplace, many sellers offer theirs, so it also needs seller accounts, rules for sellers and a way to split and pay out money.",
  "/services/browser-automation":
    "Browser automation is a program that clicks, copies and fills in forms on websites instead of a person. It fits tasks that repeat with the same steps. If the website offers an official API, that is the better way.",
  "/services/web3-apps":
    "A Web3 app is a web app that works with a blockchain through the visitor's own wallet, such as MetaMask. It makes sense when people should own something without depending on one company. Otherwise a normal database is simpler and cheaper.",
  "/resources/company-website-guide":
    "To plan a company website, choose one goal and one reader, plan the few pages they need, pick the simplest system that fits, send the same description to every developer, and decide before launch who looks after the site.",
  "/resources/project-brief-template":
    "This free project brief template helps you describe a website or web app to a developer. It covers the goal, users, must-haves, existing material, date, budget and upkeep, and opens in Word.",
  "/resources/prepare-a-web-project":
    "Before you hire a web developer, write one page with six points: the goal, the people who will use the site, what it must have and what can wait, what you already have, your date and budget, and who looks after it later.",
  "/resources/when-to-automate-a-task":
    "Automating a task is worth it when the steps are always the same, the task repeats often, and the hours saved in a year are more than the hours needed to build the automation and look after it.",
  "/resources/automation-time-calculator":
    "A task that takes 10 minutes and is done 60 times a month costs 120 hours a year. If automating it takes 20 hours, plus 1 hour a month to look after it, it pays back in about 2.2 months.",
  "/resources/update-or-rebuild-a-website":
    "Update a website when its main tasks work and its problems can be named one by one. Rebuild it when its software no longer gets security updates, when every small change takes too long, or when nobody has access to the code any more.",
  "/glossary":
    "This glossary explains twelve words that come up when a company plans a website, a web app or an automation. Each explanation needs no technical knowledge.",
  ...Object.fromEntries(Object.entries(GLOSSARY).map(([path, { definition }]) => [path, definition])),
  "/tr":
    "Ben Ongun Demirağ, Polonya'da yaşayan bir yazılım ve web geliştiriciyim. Şirket siteleri, web uygulamaları, pazaryerleri ve otomasyon araçları geliştiriyor, Avrupa ve ABD'deki ekiplerle uzaktan çalışıyorum.",
  "/tr/services":
    "Ongun Demirağ beş tür iş yapıyor: kurumsal web siteleri, web uygulamaları ve yönetim panelleri, online mağazalar ve pazaryerleri, tarayıcı otomasyonu ve Web3 uygulamaları.",
  "/tr/faq":
    "Ongun Demirağ Polonya'dan uzaktan çalışarak web siteleri, web uygulamaları ve otomasyon araçları geliştiriyor. Sabit bir fiyat listesi yok: proje bir e-postayla başlar ve kapsam, iş başlamadan önce belirlenir.",
  "/tr/contact":
    "Ongun Demirağ'a ulaşmanın en iyi yolu ongun@ongundemirag.com adresine e-posta göndermektir. Neyi yaptırmak, düzeltmek veya otomatikleştirmek istediğinizi yazın ve teklif isteyin.",
};
