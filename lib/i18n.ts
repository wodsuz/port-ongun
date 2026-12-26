export type Lang = "en" | "tr";

/** The language of a page. Turkish pages have addresses under /tr, all other pages are English. */
export const langOf = (pathname: string): Lang =>
  pathname === "/tr" || pathname.startsWith("/tr/") ? "tr" : "en";

/** English pages that also exist in Turkish. */
const TRANSLATED: Record<string, string> = {
  "/": "/tr",
  "/services": "/tr/services",
  "/faq": "/tr/faq",
  "/contact": "/tr/contact",
};

/** The same page in each language, for search engines. Empty when the page exists in one language only. */
export const versionsOf = (pathname: string): { lang: Lang; path: string }[] => {
  const pair = Object.entries(TRANSLATED).find((paths) => paths.includes(pathname));
  return pair ? [{ lang: "en", path: pair[0] }, { lang: "tr", path: pair[1] }] : [];
};

/** Where the language link leads: the same page in the other language, or its home page. */
export const otherVersionOf = (pathname: string) => {
  const lang: Lang = langOf(pathname) === "en" ? "tr" : "en";
  const version = versionsOf(pathname).find((item) => item.lang === lang);
  return { lang, path: version?.path ?? (lang === "tr" ? "/tr" : "/") };
};

export const LANG_NAMES: Record<Lang, string> = { en: "English", tr: "Türkçe" };

/** Words around the page content: menus, buttons and labels. */
export const TEXTS = {
  en: {
    home: "Home",
    skip: "Skip to the content",
    breadcrumb: "Breadcrumb",
    menu: [
      { name: "About", route: "/" },
      { name: "Resume", route: "/resume" },
      { name: "Projects", route: "/projects" },
    ],
    footer: [
      { name: "Services", path: "/services" },
      { name: "Contact", path: "/contact" },
      { name: "FAQ", path: "/faq" },
      { name: "Resources", path: "/resources" },
      { name: "Company website guide", path: "/resources/company-website-guide" },
      { name: "Glossary", path: "/glossary" },
      { name: "Press kit", path: "/press" },
      { name: "Privacy policy", path: "/privacy" },
      { name: "Terms of use", path: "/terms" },
    ],
    socialProfiles: "Social profiles",
    job: "Software & Web Developer",
    certificates: "Certificates & Skills",
    resume: "Download Resume",
    place: "Poland, Europe",
    email: "Email me now!",
    chat: "Chat with me",
    chatNote: "Opens the chat service Crisp, which sets cookies.",
    chatFailed: "The chat did not open. Please send an email instead.",
    numbers: {
      projects: "Projects on this website",
      live: "With a link to a live version",
      code: "With a link to the code",
      nextjs: "Built with Next.js",
    },
    theme: "Toggle theme!",
    related: "Related pages",
    share: "Share this page",
    shareButton: "Share",
    shareOn: (name: string) => `Share on ${name}`,
    copy: "Copy link",
    copied: "Link copied",
    copyFailed: "Copy this link:",
  },
  tr: {
    home: "Ana sayfa",
    skip: "İçeriğe geç",
    breadcrumb: "Sayfa yolu",
    menu: [
      { name: "Hakkımda", route: "/tr" },
      { name: "Hizmetler", route: "/tr/services" },
      { name: "İletişim", route: "/tr/contact" },
    ],
    footer: [
      { name: "Hizmetler", path: "/tr/services" },
      { name: "İletişim", path: "/tr/contact" },
      { name: "Sık sorulan sorular", path: "/tr/faq" },
      { name: "Projeler (İngilizce)", path: "/projects" },
      { name: "Kurumsal web sitesi rehberi (İngilizce)", path: "/resources/company-website-guide" },
      { name: "Gizlilik politikası (İngilizce)", path: "/privacy" },
      { name: "Kullanım koşulları (İngilizce)", path: "/terms" },
    ],
    socialProfiles: "Sosyal profiller",
    job: "Yazılım ve Web Geliştirici",
    certificates: "Sertifikalar ve Beceriler",
    resume: "Özgeçmişi İndir",
    place: "Polonya, Avrupa",
    email: "Bana e-posta gönderin!",
    chat: "Benimle sohbet edin",
    chatNote: "Çerez kullanan Crisp sohbet hizmetini açar.",
    chatFailed: "Sohbet açılamadı. Lütfen bunun yerine e-posta gönderin.",
    numbers: {
      projects: "Bu sitedeki projeler",
      live: "Canlı sürüm bağlantısı olan",
      code: "Kod bağlantısı olan",
      nextjs: "Next.js ile geliştirilen",
    },
    theme: "Temayı değiştir!",
    related: "İlgili sayfalar",
    share: "Bu sayfayı paylaşın",
    shareButton: "Paylaş",
    shareOn: (name: string) => `${name} üzerinde paylaş`,
    copy: "Bağlantıyı kopyala",
    copied: "Bağlantı kopyalandı",
    copyFailed: "Bu bağlantıyı kopyalayın:",
  },
};

export const textsOf = (pathname: string) => TEXTS[langOf(pathname)];
