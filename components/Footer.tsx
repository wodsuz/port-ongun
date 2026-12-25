import Link from "next/link";
import Newsletter from "./Newsletter";
import { PAGES, SOCIAL_PROFILES } from "../lib/site";

const FOOTER_PAGES = ["/contact", "/faq", "/resources", "/privacy", "/terms"];

const listClass = "flex flex-wrap justify-center gap-x-5 gap-y-2";

const Footer = () => (
  <footer className="col-span-12 p-4 text-sm text-center bg-white rounded-2xl dark:bg-dark-500">
    <Newsletter />
    <nav aria-label="Footer">
      <ul className={listClass}>
        {FOOTER_PAGES.map((path) => (
          <li key={path}>
            <Link href={path} className="hover:underline">
              {PAGES[path].name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
    <ul className={`${listClass} mt-3`} aria-label="Social profiles">
      {SOCIAL_PROFILES.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="me noopener noreferrer" className="hover:underline">
            {name}
          </a>
        </li>
      ))}
    </ul>
  </footer>
);

export default Footer;
