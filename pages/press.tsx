import Image from "next/image";
import TextPage from "../components/TextPage";
import { projects } from "../data";
import { CONTACT_EMAIL, SITE_URL } from "../lib/site";

const FACTS = [
  { label: "Name", value: "Ongun Demirağ (without special letters: Ongun Demirag)" },
  { label: "Work", value: "Software and web developer" },
  { label: "Based in", value: "Poland, working remotely with teams in Europe and the USA" },
  { label: "Freelance work since", value: "2018" },
  {
    label: "Education",
    value:
      "MSc in Mechatronics, Robotics and Automation Engineering, Poznan University of Technology; BSc in Electrical and Electronics Engineering, University of Turkish Education Association",
  },
  { label: "Builds with", value: "Next.js, React, TypeScript and Python" },
  { label: "Website", value: SITE_URL.replace("https://", "") },
];

const LOGOS = [
  { name: "Icon, 512 × 512 pixels", file: "/favicon/android-chrome-512x512.png" },
  { name: "Icon, 192 × 192 pixels", file: "/favicon/android-chrome-192x192.png" },
];

/** The ids of projects in data.ts whose screenshots suit an article. */
const SCREENSHOTS = [5, 7, 8];

const Press = () => (
  <TextPage>
    <p>
      Facts, pictures and a contact for journalists, bloggers and event organisers who write about Ongun
      Demirağ.
    </p>

    <h2>Short description</h2>
    <p>
      Ongun Demirağ is a software and web developer based in Poland. With a background in electrical
      engineering and mechatronics, Ongun builds company websites, web apps, marketplaces and automation
      tools.
    </p>

    <h2>Facts</h2>
    <dl className="space-y-2">
      {FACTS.map(({ label, value }) => (
        <div key={label} className="sm:flex">
          <dt className="font-semibold sm:w-48 sm:shrink-0">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>

    <h2>Portrait</h2>
    <p>
      <a href="/images/Propic/ongun0.jpg" download className="inline-block underline">
        <Image
          src="/images/Propic/ongun0.webp"
          alt="Portrait of Ongun Demirağ"
          width={240}
          height={225}
          className="mb-1 rounded-lg"
        />
        Download the portrait (JPG)
      </a>
    </p>

    <h2>Logo</h2>
    <ul className="flex flex-wrap gap-6">
      {LOGOS.map(({ name, file }) => (
        <li key={file}>
          <a href={file} download className="underline">
            <Image src={file} alt="Computer icon of ongundemirag.com" width={96} height={96} className="mb-1" />
            {name} (PNG)
          </a>
        </li>
      ))}
    </ul>

    <h2>Screenshots</h2>
    <ul className="grid gap-4 sm:grid-cols-2">
      {projects
        .filter(({ id }) => SCREENSHOTS.includes(id))
        .map(({ id, name, description, image_path }) => (
          <li key={id} className="p-3 bg-gray-200 rounded-lg dark:bg-dark-200">
            <Image
              src={image_path}
              alt={`${name} website`}
              width={600}
              height={375}
              className="w-full h-auto rounded-md"
            />
            <p className="mt-2 font-semibold">{name}</p>
            <p className="text-sm">{description}</p>
            <a href={image_path.replace(".webp", ".png")} download className="text-sm underline">
              Download the {name} screenshot (PNG)
            </a>
          </li>
        ))}
    </ul>

    <h2>Using the pictures</h2>
    <p>
      You may use the portrait and the icon in an article about Ongun Demirağ. Please do not change them.
      The screenshots are for articles about the project they show. Names and logos inside them belong to
      their owners.
    </p>

    <h2>Contact for journalists</h2>
    <p>
      Write to{" "}
      <a href={`mailto:${CONTACT_EMAIL}?subject=Press`} className="font-semibold underline">
        {CONTACT_EMAIL}
      </a>{" "}
      with your topic, your questions and your deadline.
    </p>
  </TextPage>
);

export default Press;
