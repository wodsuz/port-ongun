import type { AppProps } from "next/app";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../styles/globals.css";

import { ThemeProvider } from "next-themes";
import { AnimatePresence } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "nextjs-google-analytics";

function MyApp({ Component, pageProps, router }: AppProps) {
  return (
    <ThemeProvider attribute="class">
      <GoogleAnalytics
        gtagUrl="/js/ga-stat.js"
        strategy="lazyOnload"
        trackPageViews
      />
      <div className="grid grid-cols-12 gap-6 px-5 my-6 lg:my-4 lg:mb-0 md:mb-10 sm:px-16 md:px-24 lg:px-28 xl:px-36 2xl:px-44 lg:min-h-[calc(100vh-2rem)]">
        {/* // do this div style later (after putting the content) */}
        <div className="h-full col-span-12 p-4 text-base text-center bg-white lg:col-span-3 rounded-2xl dark:bg-dark-500 shadow-custom-light dark:shadow-custom-dark">
          {/* //!sidebar */}
          <Sidebar />
        </div>
        <div className="flex flex-col col-span-12 overflow-hidden bg-white rounded-2xl lg:col-span-9 dark:bg-dark-500 lg:min-h-[calc(100vh-2rem)]">
          {/* //!navbar */}
          <Navbar />
          {/* //!about */}
          <AnimatePresence mode="wait">
            <Component {...pageProps} key={router.route} />
          </AnimatePresence>
        </div>
      </div>
      <Analytics />
    </ThemeProvider>
  );
}

export default MyApp;
