import React, { useEffect, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { langOf, versionsOf } from "../lib/i18n";
import { pageDataOf } from "../lib/pageData";
import { DESCRIPTION, PAGES, shareImageOf, SITE_URL } from "../lib/site";

const PHOTO = `${SITE_URL}/images/Propic/ongun0.jpg`;

export const Getday = () => {
  const { pathname } = useRouter();
  const page = PAGES[pathname] ?? PAGES["/"];
  const listed = pathname in PAGES;
  const pageUrl = pathname === "/" || !listed ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;
  const versions = versionsOf(pathname);
  const english = versions.find(({ lang }) => lang === "en");
  const ownImage =Boolean(process.env.SHARE_IMAGES);
  const image = ownImage ? `${SITE_URL}${shareImageOf(listed ? pathname : "/")}` : PHOTO;
  const month = new Date().getMonth() + 1;
  const year = new Date().getFullYear();
  const title = `${page.title} | ${month}/${year}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Ongun Demirağ",
        description: DESCRIPTION,
        inLanguage: ["en", "tr"],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Ongun Demirağ",
        alternateName: "Ongun Demirag",
        url: SITE_URL,
        image: PHOTO,
        jobTitle: "Software & Web Developer",
        description: DESCRIPTION,
        email: "mailto:ongun@ongundemirag.com",
        address: {
          "@type": "PostalAddress",
          addressCountry: "PL",
          addressRegion: "Poland",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Poznan University of Technology",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "University of Turkish Education Association",
          },
        ],
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Python",
          "Web automation",
          "Web3",
          "Full-stack development",
        ],
        sameAs: [
          "https://github.com/wodsuz",
          "https://www.linkedin.com/in/ongun-demirag",
          "https://www.hackerrank.com/wodsuz",
          "https://vercel.com/wodsuz",
          SITE_URL,
        ],
      },
      ...pageDataOf(pathname),
    ],
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <meta
        name="keywords"
        content="Ongun Demirag, Ongun Demirağ, software developer, web developer, Next.js, React, TypeScript, Python, full stack developer, Poland, portfolio, automation"
      />
      <meta name="author" content="Ongun Demirağ" />
      <meta name="robots" content={listed ? "index, follow" : "noindex"} />
      <link rel="canonical" href={pageUrl} />
      {versions.map(({ lang, path }) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={`${SITE_URL}${path}`} />
      ))}
      {/* Visitors with any other language get the English page. */}
      {english && <link key="x-default" rel="alternate" hrefLang="x-default" href={`${SITE_URL}${english.path}`} />}

      <link rel="alternate" type="application/rss+xml" title={PAGES["/resources"].title} href={`${SITE_URL}/feed.xml`} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Ongun Demirağ" />
      <meta property="og:locale" content={langOf(pathname) === "tr" ? "tr_TR" : "en_US"} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={image} />
      {ownImage && <meta property="og:image:width" content="1200" />}
      {ownImage && <meta property="og:image:height" content="630" />}
      <meta property="og:image:alt" content={ownImage ? page.title : "Ongun Demirağ profile photo"} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>
  );
};

export const DisplayDate = () => {
  // Filled in the browser: the page itself is built ahead of time.
  const [date, setDate] = useState("");
  useEffect(() => {
    const now = new Date();
    setDate(`${now.getMonth() + 1} / ${now.getFullYear()}`);
  }, []);
  return (
    <div className="text-sm">
      <p>
        {" "}
        © OngunDemirag- {date}{" "}
      </p>
    </div>
  );
};
