import { FunctionComponent } from "react";
import Link from "next/link";
import { IQuestion } from "../lib/faq";

const Questions: FunctionComponent<{ questions: IQuestion[] }> = ({ questions }) => (
  <>
    {questions.map(({ question, answer, link }) => (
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
  </>
);

export default Questions;
