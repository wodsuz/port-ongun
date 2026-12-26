import { useEffect, useState } from "react";
import Link from "next/link";
import {
  defaultVersion,
  HOME_BUTTON,
  pickVersion,
  reportClick,
  reportShown,
} from "../lib/homeExperiment";

/** The main button of the home page. Its text is what the page experiment compares. */
const HomeAction = () => {
  const [version, setVersion] = useState(defaultVersion);

  // Chosen in the browser: the page itself is built ahead of time.
  useEffect(() => {
    const picked = pickVersion();
    setVersion(picked);
    return reportShown(picked);
  }, []);

  return (
    <p className="my-4 text-center">
      <Link
        href="/contact"
        onClick={() => reportClick(version)}
        className="inline-block px-5 py-2 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red hover:scale-105"
      >
        {HOME_BUTTON[version]}
      </Link>
    </p>
  );
};

export default HomeAction;
