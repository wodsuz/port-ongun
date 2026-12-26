import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { MdClose } from "react-icons/md";
import { claimOffer, offerFits } from "../lib/offer";

const READING_TIME = 20_000;

/** One offer, shown once, after a visitor has read a guide or a service page to the end. */
const Offer = () => {
  const { pathname } = useRouter();
  const end = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  // Decided once: a page that is fading out already gets the address of the next one.
  const [fits] = useState(() => offerFits(pathname));

  useEffect(() => {
    if (!fits || !end.current || typeof IntersectionObserver === "undefined") return;
    const opened = Date.now();
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // On a tall screen the end is visible at once, so wait until there was time to read.
      const wait = Math.max(0, READING_TIME - (Date.now() - opened));
      timer = setTimeout(() => claimOffer() && setOpen(true), wait);
    });
    observer.observe(end.current);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [fits]);

  if (!fits) return null;

  return (
    <>
      <div ref={end} aria-hidden="true" />
      {open ? (
        <section
          aria-label="Offer"
          className="fixed z-40 p-4 pr-12 text-sm bg-white border border-gray-300 rounded-2xl inset-x-3 bottom-3 sm:left-auto sm:w-80 dark:bg-dark-200 dark:border-dark-700 shadow-custom-light dark:shadow-custom-dark"
        >
          <p className="font-semibold">Are you planning a website or an automation?</p>
          <p className="mt-1">
            Describe it in a few lines and{" "}
            <Link href="/contact" className="underline">
              ask for a quote
            </Link>
            .
          </p>
          <button
            type="button"
            aria-label="Close the offer"
            onClick={() => setOpen(false)}
            className="absolute p-1 bg-gray-200 rounded-full top-3 right-3 dark:bg-dark-100"
          >
            <MdClose size={20} aria-hidden="true" />
          </button>
        </section>
      ) : null}
    </>
  );
};

export default Offer;
