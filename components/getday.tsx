import React from "react";
import Head from "next/head";

const SITE_URL = "https://www.ongundemirag.com";
const OG_IMAGE = `${SITE_URL}/images/Propic/ongun0.jpg`;

const DESCRIPTION =
  "Ongun Demirağ — Software & web developer in Poland. 7+ years building with Next.js, React, TypeScript, and Python. Full-stack products, automation tools, Web3 apps, and remote engineering support.";

export const Getday = () => {
  const month = new Date().getMonth() + 1;
  const year = new Date().getFullYear();
  const title = `Ongun Demirağ | ${month}/${year}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Ongun Demirağ",
        description: DESCRIPTION,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Ongun Demirağ",
        alternateName: "Ongun Demirag",
        url: SITE_URL,
        image: OG_IMAGE,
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
    ],
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={DESCRIPTION} />
      <meta
        name="keywords"
        content="Ongun Demirag, Ongun Demirağ, software developer, web developer, Next.js, React, TypeScript, Python, full stack developer, Poland, portfolio, automation"
      />
      <meta name="author" content="Ongun Demirağ" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={SITE_URL} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Ongun Demirağ" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:url" content={SITE_URL} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:alt" content="Ongun Demirağ profile photo" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={DESCRIPTION} />
      <meta name="twitter:image" content={OG_IMAGE} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>
  );
};

export const DisplayDate = () => {
  const month = new Date().getMonth() + 1;
  const year = new Date().getFullYear();
  return (
    <div className="text-sm">
      <p>
        {" "}
        © OngunDemirag- {month} / {year}{" "}
      </p>
    </div>
  );
};
