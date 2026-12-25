import { QUESTIONS } from "./faq";
import { breadcrumbsOf, SITE_URL } from "./site";

/** Search engine data for what this page really shows: its breadcrumbs and, on the FAQ page, its questions. */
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

  if (pathname === "/faq") {
    data.push({
      "@type": "FAQPage",
      mainEntity: QUESTIONS.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }

  return data;
};
