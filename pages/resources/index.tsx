import Link from "next/link";
import TextPage from "../../components/TextPage";
import { ARTICLES, PAGES } from "../../lib/site";

const Resources = () => (
  <TextPage>
    <p>Practical notes for people who plan a website, a web app or an automation.</p>
    {ARTICLES.map((path) => (
      <section key={path} className="p-4 bg-gray-200 rounded-lg dark:bg-dark-200">
        <h2 className="!pt-0">
          <Link href={path} className="hover:underline">
            {PAGES[path].name}
          </Link>
        </h2>
        <p className="mt-1">{PAGES[path].description}</p>
      </section>
    ))}
    <p>
      Do you use a feed reader? Follow new guides with the{" "}
      <a href="/feed.xml" className="underline">
        RSS feed
      </a>
      .
    </p>
  </TextPage>
);

export default Resources;
