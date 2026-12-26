import { useEffect } from "react";
import type { AppProps } from "next/app";
import Breadcrumbs from "../components/Breadcrumbs";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Getday } from "../components/getday";
import { langOf, textsOf } from "../lib/i18n";
import "../styles/globals.css";
import { Kaushan_Script } from "next/font/google";

import { ThemeProvider } from "next-themes";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { GoogleAnalytics } from "nextjs-google-analytics";

const kaushan = Kaushan_Script({ weight: "400", subsets: ["latin", "latin-ext"], display: "swap" });

function MyApp({ Component, pageProps, router }: AppProps) {
  // The document has the language of the first page. This follows the visitor to pages in the other language.
  const lang = langOf(router.pathname);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <ThemeProvider attribute="class">
      <style jsx global>{`:root { --font-kaushan: ${kaushan.style.fontFamily}; }`}</style>
      <Getday />
      <GoogleAnalytics
        gtagUrl="/js/ga-stat.js"
        strategy="lazyOnload"
        trackPageViews
      />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:top-3 focus:left-3 focus:px-4 focus:py-2 focus:bg-white focus:rounded-full dark:focus:bg-dark-200"
      >
        {textsOf(router.pathname).skip}
      </a>
      <div className="grid grid-cols-12 gap-4 px-3 my-4 sm:gap-6 sm:px-8 sm:my-6 md:px-16 md:mb-10 lg:gap-6 lg:px-28 lg:my-4 xl:px-36 2xl:px-44 lg:min-h-[calc(100vh-2rem)]">
        <div className="h-full col-span-12 p-4 text-base text-center bg-white lg:col-span-3 rounded-2xl dark:bg-dark-500 shadow-custom-light dark:shadow-custom-dark">
          <Sidebar />
        </div>
        <main id="content" tabIndex={-1} className="flex flex-col col-span-12 min-h-0 overflow-hidden bg-white rounded-2xl lg:col-span-9 dark:bg-dark-500 lg:h-[calc(100vh-2rem)]">
          <Navbar />
          <Breadcrumbs />
          {/* Follows the visitor's reduced motion setting. */}
          <MotionConfig reducedMotion="user">
            <AnimatePresence mode="wait">
              <Component {...pageProps} key={router.route} />
            </AnimatePresence>
          </MotionConfig>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default MyApp;
