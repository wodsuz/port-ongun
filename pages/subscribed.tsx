import Head from "next/head";
import Link from "next/link";

// People land here after they click the link in the newsletter confirmation email.
const Subscribed = () => (
  <div className="flex-1 px-4 py-10 text-center sm:px-6">
    <Head>
      <title>Newsletter confirmed</title>
    </Head>
    <h1 className="text-2xl font-semibold">You are on the list</h1>
    <p className="my-3">
      Your address is confirmed. Every email has an unsubscribe link, so you can stop at any time.
    </p>
    <Link href="/" className="underline">
      Back to the home page
    </Link>
  </div>
);

export default Subscribed;
