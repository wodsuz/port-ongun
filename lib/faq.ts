export interface IQuestion {
  question: string;
  answer: string;
  link?: { href: string; text: string };
}

/** Shown on the FAQ page, and given to search engines in the same words. */
export const QUESTIONS: IQuestion[] = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Company websites, web apps, dashboards, marketplaces, browser and workflow automation, and connections between a website and other systems.",
    link: { href: "/projects", text: "See earlier projects" },
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "Mostly Next.js, React, TypeScript and Tailwind CSS for websites and web apps, and Python with Selenium for automation.",
    link: { href: "/resume", text: "See all skills and tools" },
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on what has to be built, so there is no fixed price list. Send a short description of what you need and ask for a quote.",
    link: { href: "/contact", text: "Ask for a quote" },
  },
  {
    question: "How do we start?",
    answer:
      "Send an email with your goal, the address of your current website if you have one, and the date you have in mind. We then agree on the scope before any work starts.",
    link: { href: "/contact", text: "Go to the contact page" },
  },
  {
    question: "Can you improve a website or app that already exists?",
    answer:
      "Yes. That includes improving speed and reliability, and moving older code to current technology step by step.",
  },
  {
    question: "Where are you based, and do you work remotely?",
    answer:
      "I am based in Poland and work remotely, with experience in teams in Europe and the USA. We can work together in English.",
  },
];
