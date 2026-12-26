import Link from "next/link";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";
import { PAGES } from "../../lib/site";

const FILE = "/downloads/web-project-brief.rtf";

const ProjectBriefTemplate = () => (
  <TextPage>
    <h1 className="text-2xl font-bold">{PAGES["/resources/project-brief-template"].name}</h1>
    <ShortAnswer path="/resources/project-brief-template" />

    <p className="text-center">
      <a
        href={FILE}
        download
        className="inline-block px-5 py-2 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red hover:scale-105"
      >
        Download the template
      </a>
    </p>
    <p>
      The file opens in Word, Google Docs and LibreOffice. It is free, and you do not have to leave an
      email address.
    </p>

    <h2>What is in it</h2>
    <ul className="text-list">
      <li>The goal, in one sentence</li>
      <li>Up to three groups of users and what each must be able to do</li>
      <li>Two lists: what the first version must have, and what can wait</li>
      <li>A checklist of what you already have, from the domain name to photos</li>
      <li>The date, the reason for it, and your budget range</li>
      <li>Who looks after the website later, and in whose name the accounts are</li>
      <li>Four questions to ask every developer</li>
    </ul>

    <h2>How to use it</h2>
    <ul className="text-list">
      <li>Fill it in with the people who will work with the website. Half an hour is enough to start.</li>
      <li>Leave a field empty when you do not know the answer. An open question is useful too.</li>
      <li>Send the same file to everyone you ask, so you can compare the offers.</li>
      <li>Do not write passwords into it.</li>
    </ul>

    <h2>Help with the answers</h2>
    <p>
      The guide{" "}
      <Link href="/resources/prepare-a-web-project" className="underline">
        {PAGES["/resources/prepare-a-web-project"].name}
      </Link>{" "}
      explains the six points one by one.{" "}
      <Link href="/resources/company-website-guide" className="underline">
        {PAGES["/resources/company-website-guide"].name}
      </Link>{" "}
      covers the whole way from the idea to upkeep.
    </p>
    <p>
      Is your brief ready?{" "}
      <Link href="/contact" className="underline">
        Send it to me
      </Link>{" "}
      and ask for a quote.
    </p>
  </TextPage>
);

export default ProjectBriefTemplate;
