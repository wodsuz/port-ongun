import Link from "next/link";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";
import { GLOSSARY, TERMS } from "../../lib/glossary";
import { PAGES } from "../../lib/site";

const Glossary = () => (
  <TextPage>
    <ShortAnswer path="/glossary" />
    <p>Open a word for an example and for what it means when you plan your own project.</p>
    <dl className="space-y-3">
      {TERMS.map((path) => (
        <div key={path} className="p-4 bg-gray-200 rounded-lg dark:bg-dark-200">
          <dt className="text-lg font-semibold">
            <Link href={path} className="hover:underline">
              {GLOSSARY[path].name}
            </Link>
          </dt>
          <dd className="mt-1">{GLOSSARY[path].definition}</dd>
        </div>
      ))}
    </dl>
    <p>
      The words appear in context in{" "}
      <Link href="/resources/company-website-guide" className="underline">
        {PAGES["/resources/company-website-guide"].name.toLowerCase()}
      </Link>
      . Is a word missing?{" "}
      <Link href="/contact" className="underline">
        Tell me which one
      </Link>
      .
    </p>
  </TextPage>
);

export default Glossary;
