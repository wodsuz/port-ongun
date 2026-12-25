import Link from "next/link";
import TextPage from "../components/TextPage";
import { QUESTIONS } from "../lib/faq";

const Faq = () => (
  <TextPage>
    <p>Short answers to what people usually want to know before a project starts.</p>
    {QUESTIONS.map(({ question, answer, link }) => (
      <section key={question}>
        <h2>{question}</h2>
        <p className="mt-1">
          {answer}{" "}
          {link ? (
            <Link href={link.href} className="underline">
              {link.text}
            </Link>
          ) : null}
        </p>
      </section>
    ))}
  </TextPage>
);

export default Faq;
