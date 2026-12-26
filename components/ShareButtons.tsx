import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { textsOf } from "../lib/i18n";
import { PAGES, SITE_URL } from "../lib/site";

const buttonClass = "px-3 py-1 bg-gray-200 rounded-full dark:bg-dark-200 hover:underline";

/** Shares the current page. The picture comes from the page's og:image. */
const ShareButtons = () => {
  const { pathname } = useRouter();
  const [canShare, setCanShare] = useState(false);
  const [message, setMessage] = useState("");

  // Known only in the browser: the page itself is built ahead of time.
  useEffect(() => setCanShare(typeof navigator.share === "function"), []);

  const page = PAGES[pathname];
  if (!page) return null;
  const texts = textsOf(pathname);

  const url = `${SITE_URL}${pathname}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(page.title);
  const links = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { name: "X", href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}` },
    { name: "WhatsApp", href: `https://wa.me/?text=${encodedText}%20${encodedUrl}` },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setMessage(texts.copied);
    } catch {
      setMessage(`${texts.copyFailed} ${url}`);
    }
  };

  return (
    <section aria-label={texts.share} className="flex flex-wrap items-center gap-2 text-sm">
      <span className="font-semibold">{texts.share}</span>
      {canShare ? (
        <button
          type="button"
          className={buttonClass}
          // Closing the share window without sharing is not an error.
          onClick={() => navigator.share({ title: page.title, text: page.title, url }).catch(() => {})}
        >
          {texts.shareButton}
        </button>
      ) : null}
      {links.map(({ name, href }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={texts.shareOn(name)}
          className={buttonClass}
        >
          {name}
        </a>
      ))}
      <button type="button" className={buttonClass} onClick={copyLink}>
        {texts.copy}
      </button>
      <span role="status">{message}</span>
    </section>
  );
};

export default ShareButtons;
