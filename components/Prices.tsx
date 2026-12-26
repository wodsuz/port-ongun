import Link from "next/link";
import { PLANS } from "../lib/prices";
import { PAGES } from "../lib/site";

/** What each kind of work starts at, what is included and who it is for. Shows nothing until a price is set. */
const Prices = () => {
  if (!PLANS.length) return null;

  return (
    <section aria-labelledby="prices">
      <h2 id="prices">Prices</h2>
      <p className="mt-1">
        Each price is where a project of this kind starts. We agree on the scope and the final price
        before any work begins.
      </p>
      <ul className="grid gap-4 mt-3 md:grid-cols-2">
        {PLANS.map(({ path, price, forWhom, includes }) => (
          <li key={path} className="p-4 bg-gray-200 rounded-lg dark:bg-dark-200">
            <h3 className="font-semibold">
              <Link href={path} className="hover:underline">
                {PAGES[path].name}
              </Link>
            </h3>
            <p className="mt-1">
              From <b className="text-xl">{price}</b>
            </p>
            <p className="mt-2">
              <b>For:</b> {forWhom}
            </p>
            <p className="mt-2 font-semibold">Included:</p>
            <ul className="text-list">
              {includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Prices;
