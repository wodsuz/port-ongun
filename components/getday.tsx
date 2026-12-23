import React, { useEffect, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";

const SITE_URL = "https://www.ongundemirag.com";
const OG_IMAGE = `${SITE_URL}/images/Propic/ongun0.jpg`;

const DESCRIPTION =
  "Ongun Demirağ — Software & web developer in Poland. 7+ years building with Next.js, React, TypeScript, and Python. Full-stack products, automation tools, Web3 apps, and remote engineering support.";

/** Each page has its own title, description and address, so search engines list all of them. */
const PAGES: Record<string, { title: string; description: string }> = {
  "/": { title: "Ongun Demirağ – Software & Web Developer", description: DESCRIPTION },
  "/projects": {
    title: "Projects by Ongun Demirağ – Web Apps & Automation",
    description:
      "Web apps, marketplaces, SaaS products and automation tools built by Ongun Demirağ with Next.js, React, TypeScript and Python.",
  },
  "/resume": {
    title: "Ongun Demirağ – Resume, Experience & Skills",
    description:
      "Resume of Ongun Demirağ: education in electrical engineering and mechatronics, software and web development experience, languages, frameworks and tools.",
  },
};

export const Getday = () => {
  const { pathname } = useRouter();
  const page = PAGES[pathname] ?? PAGES["/"];
  const listed = pathname in PAGES;
  const pageUrl = pathname === "/" || !listed ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;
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
      <meta name="description" content={page.description} />
      <meta
        name="keywords"
        content="Ongun Demirag, Ongun Demirağ, software developer, web developer, Next.js, React, TypeScript, Python, full stack developer, Poland, portfolio, automation"
      />
      <meta name="author" content="Ongun Demirağ" />
      <meta name="robots" content={listed ? "index, follow" : "noindex"} />
      <link rel="canonical" href={pageUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Ongun Demirağ" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:alt" content="Ongun Demirağ profile photo" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={OG_IMAGE} />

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
