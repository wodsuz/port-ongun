import { FunctionComponent } from "react";
import Link from "next/link";
import ProjectLinks from "./ProjectLinks";
import ShortAnswer from "./ShortAnswer";
import TextPage from "./TextPage";
import { SERVICE_PAGES } from "../lib/services";
import { PAGES } from "../lib/site";

/** One kind of work: what it needs, when it fits, and the projects that show it. */
const ServicePage: FunctionComponent<{ path: string }> = ({ path }) => {
  const { intro, sections, projects: ids, guide } = SERVICE_PAGES[path];

  return (
    <TextPage>
      <h1 className="text-2xl font-bold">{PAGES[path].name}</h1>
      <ShortAnswer path={path} />
      <p>{intro}</p>

      {sections.map(({ title, text, list }) => (
        <section key={title}>
          <h2>{title}</h2>
          {text ? <p className="mt-1">{text}</p> : null}
          {list ? (
            <ul className="mt-1 text-list">
              {list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <h2>{ids.length > 1 ? "Projects of this kind" : "A project of this kind"}</h2>
      <ProjectLinks ids={ids} />

      <p>
        Read next:{" "}
        <Link href={guide} className="underline">
          {PAGES[guide].name}
        </Link>
      </p>
      <p>
        Do you have a project like this?{" "}
        <Link href="/contact" className="underline">
          Describe it in an email
        </Link>{" "}
        and ask for a quote.
      </p>
    </TextPage>
  );
};

export default ServicePage;
