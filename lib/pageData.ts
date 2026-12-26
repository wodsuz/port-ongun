import { QUESTIONS, QUESTIONS_TR } from "./faq";
import { GLOSSARY } from "./glossary";
import { breadcrumbsOf, PAGES, SERVICES, SITE_URL } from "./site";

/** Search engine data for what this page really shows: its breadcrumbs, its service, its word or its questions. */
export const pageDataOf = (pathname: string) => {
  const data: Record<string, unknown>[] = [];

  const steps = breadcrumbsOf(pathname);
  if (steps.length) {
    data.push({
      "@type": "BreadcrumbList",
      itemListElement: steps.map(({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: `${SITE_URL}${path}`,
      })),
    });
  }

  if (SERVICES.includes(pathname)) {
    data.push({
      "@type": "Service",
      name: PAGES[pathname].name,
      description: PAGES[pathname].description,
      url: `${SITE_URL}${pathname}`,
      provider: { "@id": `${SITE_URL}/#person` },
    });
  }

  if (GLOSSARY[pathname]) {
    data.push({
      "@type": "DefinedTerm",
      name: GLOSSARY[pathname].name,
      description: GLOSSARY[pathname].definition,
      url: `${SITE_URL}${pathname}`,
      inDefinedTermSet: `${SITE_URL}/glossary`,
    });
  }

  if (pathname === "/faq" || pathname === "/tr/faq") {
    data.push({
      "@type": "FAQPage",
      mainEntity: (pathname === "/faq" ? QUESTIONS : QUESTIONS_TR).map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }

  return data;
};
