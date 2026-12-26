import Document, { Html, Head, Main, NextScript } from "next/document";
import Favicon from "../components/Favicon";
import { langOf } from "../lib/i18n";

class MyDocument extends Document {
  render() {
    return (
      <Html lang={langOf(this.props.__NEXT_DATA__.page)}>
        <Head>
          <meta charSet="utf-8" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, viewport-fit=cover"
          />
          <Favicon />
          {/* Google Search Console, once its code is set. */}
          {process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && (
            <meta
              name="google-site-verification"
              content={process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION}
            />
          )}
          {/* Visit counter, sets no cookies. */}
          <script
            defer
            src="https://ai-project-manager.ongun-demirag.workers.dev/t.js"
            data-project="81c2e3f5-5a9d-48a8-9a5e-6104ed530ecf"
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
