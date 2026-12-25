import { useEffect, useState } from "react";
import Script from "next/script";

import {
  AdChoice,
  adsEnabled,
  adsId,
  applyAdChoice,
  readAdChoice,
  saveAdChoice,
} from "../lib/adConversion";

// Asks before the Google Ads tag is loaded. Shows nothing until the Google Ads settings exist.
const AdConsent = () => {
  const [choice, setChoice] = useState<AdChoice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!adsEnabled) return;
    const saved = readAdChoice();
    setChoice(saved);
    setOpen(!saved);
    if (saved) applyAdChoice(saved);
  }, []);

  if (!adsEnabled) return null;

  const choose = (next: AdChoice) => {
    saveAdChoice(next);
    applyAdChoice(next);
    setChoice(next);
    setOpen(false);
  };

  const buttonClass =
    "px-5 py-2 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red";

  return (
    <>
      {choice === "granted" && (
        <Script
          id="google-ads"
          src={`https://www.googletagmanager.com/gtag/js?id=${adsId}`}
          strategy="afterInteractive"
        />
      )}
      {open ? (
        <div
          role="region"
          aria-label="Ad cookies"
          className="fixed z-50 max-w-md p-4 mx-auto text-sm bg-white rounded-2xl inset-x-3 bottom-3 dark:bg-dark-200 shadow-custom-light dark:shadow-custom-dark"
        >
          <p>
            May this site use Google Ads cookies to measure whether its ads lead
            to an email? They stay off unless you allow them.
          </p>
          <div className="flex justify-center mt-3 space-x-3">
            <button type="button" className={buttonClass} onClick={() => choose("denied")}>
              Decline
            </button>
            <button type="button" className={buttonClass} onClick={() => choose("granted")}>
              Allow
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="mt-2 text-xs underline" onClick={() => setOpen(true)}>
          Ad cookies
        </button>
      )}
    </>
  );
};

export default AdConsent;
