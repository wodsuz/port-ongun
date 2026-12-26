import { event } from "nextjs-google-analytics";

// Compares two versions of the main button on the home page. README.md explains how to read the result.
export type HomeVersion = "a" | "b";

export const HOME_BUTTON: Record<HomeVersion, string> = {
  a: "Ask for a quote",
  b: "Tell me about your project",
};

const chosen = process.env.NEXT_PUBLIC_HOME_VERSION;

/** The version in the page itself: the winner once it is set, version A until then. */
export const defaultVersion: HomeVersion = chosen === "b" ? "b" : "a";

/** Runs only while the result can be counted and no winner is set. */
export const experimentRuns =
  Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) && chosen !== "a" && chosen !== "b";

// Kept in memory until the page is reloaded, so nothing is stored on the visitor's device.
let current: HomeVersion | null = null;
let shownReported = false;

/** Half of the visits get each version, and a visit keeps the version it got. */
export const pickVersion = (): HomeVersion => {
  if (!experimentRuns) return defaultVersion;
  current ??= Math.random() < 0.5 ? "a" : "b";
  return current;
};

/** Counts the visit once. Analytics loads after the page, so this waits for it. Returns a way to stop waiting. */
export const reportShown = (version: HomeVersion) => {
  if (!experimentRuns || shownReported) return () => {};
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    if ("gtag" in window) {
      shownReported = true;
      event("home_version_shown", { home_version: version, nonInteraction: true });
    }
    if (shownReported || tries >= 20) clearInterval(timer);
  }, 500);
  return () => clearInterval(timer);
};

export const reportClick = (version: HomeVersion) => {
  if (experimentRuns) event("home_version_click", { home_version: version });
};
