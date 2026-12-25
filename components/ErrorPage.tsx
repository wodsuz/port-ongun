import { FunctionComponent } from "react";
import Head from "next/head";
import Link from "next/link";

const linkClass =
  "px-5 py-2 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red";

/** Friendly page for missing addresses and errors, with a way back. */
const ErrorPage: FunctionComponent<{ title: string; text: string }> = ({ title, text }) => (
  <div className="flex-1 px-4 py-10 text-center sm:px-6">
    <Head>
      <title>{`${title} – Ongun Demirağ`}</title>
    </Head>
    <h1 className="text-2xl font-semibold">{title}</h1>
    <p className="my-4">{text}</p>
    <div className="flex flex-wrap justify-center gap-3">
      <Link href="/" className={linkClass}>
        Go to the home page
      </Link>
      <Link href="/projects" className={linkClass}>
        See the projects
      </Link>
      <Link href="/contact" className={linkClass}>
        Contact me
      </Link>
    </div>
  </div>
);

export default ErrorPage;
