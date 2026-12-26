import Link from "next/link";
import { useRouter } from "next/router";
import Newsletter from "./Newsletter";
import { textsOf } from "../lib/i18n";
import { SOCIAL_PROFILES } from "../lib/site";

const listClass = "flex flex-wrap justify-center gap-x-5 gap-y-2";

const Footer = () => {
  const { footer, socialProfiles } = textsOf(useRouter().pathname);
  return (
    <footer className="col-span-12 p-4 text-sm text-center bg-white rounded-2xl dark:bg-dark-500">
      <Newsletter />
      <nav aria-label="Footer">
        <ul className={listClass}>
          {footer.map(({ name, path }) => (
            <li key={path}>
              <Link href={path} className="hover:underline">
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className={`${listClass} mt-3`} aria-label={socialProfiles}>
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
};

export default Footer;
