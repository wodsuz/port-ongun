import Document, { Html, Head, Main, NextScript } from "next/document";
import Favicon from "../components/Favicon";

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta charSet="utf-8" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, viewport-fit=cover"
          />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            href="https://fonts.googleapis.com/css2?family=Kaushan+Script&display=swap"
            rel="stylesheet"
          />
          <Favicon />
          <meta
            name="description"
            content="Ongun Demirağ — Software & web developer in Poland. 7+ years building with Next.js, React, TypeScript, and Python."
          />
          <meta
            name="keywords"
            content="Ongun Demirag, software developer, Next.js, React, TypeScript, Python, portfolio, Poland"
          />
        </Head>
        <body className="bg-gradient-to-r from-indigo-purple to-indigo-red dark:from-dark-500 dark:to-dark-700 dark:text-white">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
