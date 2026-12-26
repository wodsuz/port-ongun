import Link from "next/link";
import Prices from "../../components/Prices";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";
import { PAGES, SERVICES } from "../../lib/site";

const Services = () => (
  <TextPage>
    <ShortAnswer path="/services" />
    <p>
      These are the kinds of projects I build most often. Each page explains what such a project needs,
      when a simpler solution is enough, and which of my projects show it.
    </p>
    {SERVICES.map((path) => (
      <section key={path} className="p-4 bg-gray-200 rounded-lg dark:bg-dark-200">
        <h2 className="!pt-0">
          <Link href={path} className="hover:underline">
            {PAGES[path].name}
          </Link>
        </h2>
        <p className="mt-1">{PAGES[path].description}</p>
      </section>
    ))}
    <Prices />
    <p>
      Is your project not on this list?{" "}
      <Link href="/contact" className="underline">
        Describe it in an email
      </Link>{" "}
      and ask whether it fits.
    </p>
  </TextPage>
);

export default Services;
