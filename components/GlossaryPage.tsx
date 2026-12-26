import { FunctionComponent } from "react";
import Link from "next/link";
import ShortAnswer from "./ShortAnswer";
import TextPage from "./TextPage";
import { GLOSSARY } from "../lib/glossary";
import { PAGES } from "../lib/site";

/** One word of the field: what it means, an example, and what to do with it. */
const GlossaryPage: FunctionComponent<{ path: string }> = ({ path }) => {
  const { name, example, advice, seeAlso, more } = GLOSSARY[path];

  return (
    <TextPage>
      <h1 className="text-2xl font-bold">{name}</h1>
      <ShortAnswer path={path} />

      <h2>An example</h2>
      <p>{example}</p>

      <h2>What this means for your project</h2>
      <p>{advice}</p>

      <p>
        See also:{" "}
        {seeAlso.map((other, index) => (
          <span key={other}>
            {index > 0 ? ", " : ""}
            <Link href={other} className="underline">
              {GLOSSARY[other].name}
            </Link>
          </span>
        ))}
      </p>
      <p>
        Read more:{" "}
        <Link href={more} className="underline">
          {PAGES[more].name}
        </Link>
      </p>
    </TextPage>
  );
};

export default GlossaryPage;
