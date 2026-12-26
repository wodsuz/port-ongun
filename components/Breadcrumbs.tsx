import Link from "next/link";
import { useRouter } from "next/router";
import { textsOf } from "../lib/i18n";
import { breadcrumbsOf } from "../lib/site";

const Breadcrumbs = () => {
  const { pathname } = useRouter();
  const steps = breadcrumbsOf(pathname);
  if (!steps.length) return null;

  return (
    <nav aria-label={textsOf(pathname).breadcrumb} className="px-4 pb-2 text-sm sm:px-6">
      <ol className="flex flex-wrap gap-x-2">
        {steps.map(({ name, path }) =>
          path === pathname ? (
            <li key={path} aria-current="page">
              {name}
            </li>
          ) : (
            <li key={path}>
              <Link href={path} className="underline">
                {name}
              </Link>{" "}
              <span aria-hidden="true">/</span>
            </li>
          )
        )}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
