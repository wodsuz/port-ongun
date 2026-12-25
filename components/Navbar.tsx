import { useState, useEffect, FunctionComponent } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ARTICLES, PAGES } from "../lib/site";

const NavItem: FunctionComponent<{
  active: string;
  setActive: Function;
  name: string;
  route: string;
}> = ({ active, setActive, name, route }) => {
  return active !== name ? (
    <Link href={route} className="flex transition duration-1000 group ">
      <span className="mx-2 cursor-pointer " onClick={() => setActive(name)}>
        {name}
        <span className="block max-w-0 group-hover:max-w-full transition-all duration-1000 h-0.5 bg-primary"></span>
      </span>
    </Link>
  ) : null;
};

const isArticle = (pathname: string) => ARTICLES.includes(pathname);

const tabOf = (pathname: string) =>
  PAGES[isArticle(pathname) ? "/resources" : pathname]?.name ?? { "/payment": "Payment", "/pay": "Payment" }[pathname] ?? "";

const Navbar = () => {
  const { pathname } = useRouter();

  const [active, setActive] = useState(() => tabOf(pathname));

  useEffect(() => {
    setActive(tabOf(pathname));
  }, [pathname]);
  // Articles and error pages show their own title as the main heading.
  const Heading = !active || isArticle(pathname) ? "p" : "h1";
  return (
    <div className="flex items-center justify-between gap-2 px-3 py-3 my-2 sm:px-5 sm:my-3">
      <Heading className="text-lg font-bold border-b-2 sm:text-xl md:text-2xl border-primary">
        {active}
      </Heading>

      <div className="flex text-sm font-normal sm:text-base md:text-xl">
        <NavItem active={active} setActive={setActive} name="About" route="/" />
        <NavItem
          active={active}
          setActive={setActive}
          name="Resume"
          route="/resume"
        />
        <NavItem
          active={active}
          setActive={setActive}
          name="Projects"
          route="/projects"
        />
      </div>
    </div>
  );
};

export default Navbar;
