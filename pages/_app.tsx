import type { AppProps } from "next/app";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Getday } from "../components/getday";
import "../styles/globals.css";

import { ThemeProvider } from "next-themes";
import { AnimatePresence } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "nextjs-google-analytics";

function MyApp({ Component, pageProps, router }: AppProps) {
  return (
    <ThemeProvider attribute="class">
      <Getday />
      <GoogleAnalytics
        gtagUrl="/js/ga-stat.js"
        strategy="lazyOnload"
        trackPageViews
      />
      <div className="grid grid-cols-12 gap-4 px-3 my-4 sm:gap-6 sm:px-8 sm:my-6 md:px-16 md:mb-10 lg:gap-6 lg:px-28 lg:my-4 lg:mb-0 xl:px-36 2xl:px-44 lg:min-h-[calc(100vh-2rem)]">
        <div className="h-full col-span-12 p-4 text-base text-center bg-white lg:col-span-3 rounded-2xl dark:bg-dark-500 shadow-custom-light dark:shadow-custom-dark">
          <Sidebar />
        </div>
        <div className="flex flex-col col-span-12 min-h-0 overflow-hidden bg-white rounded-2xl lg:col-span-9 dark:bg-dark-500 lg:h-[calc(100vh-2rem)]">
          <Navbar />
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
