import Link from "next/link";
import { useRouter } from "next/router";
import ShareButtons from "./ShareButtons";
import { textsOf } from "../lib/i18n";
import { PAGES, relatedTo } from "../lib/site";

/** Closes the content of every public page: where to go next, and how to share it. */
const PageEnd = () => {
  const { pathname } = useRouter();
  const { related } = textsOf(pathname);
  return (
    <div className="pt-4 mt-6 mb-3 space-y-4 border-t border-gray-300 dark:border-dark-200">
      <nav aria-label={related} className="text-sm">
        <p className="font-semibold">{related}</p>
        <ul className="flex flex-wrap mt-1 gap-x-5 gap-y-2">
          {relatedTo(pathname).map((path) => (
            <li key={path}>
              <Link href={path} className="underline">
                {PAGES[path].name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ShareButtons />
    </div>
  );
};

export default PageEnd;
