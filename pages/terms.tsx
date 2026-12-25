import Link from "next/link";
import TextPage from "../components/TextPage";
import { CONTACT_EMAIL } from "../lib/site";

const Terms = () => (
  <TextPage>
    <p>Last updated: 25 December 2026</p>
    <p>
      These terms apply when you use ongundemirag.com, the portfolio website of Ongun Demirağ, based
      in Poland.
    </p>

    <h2>What this website is for</h2>
    <p>
      It presents my work, skills and services and offers general guides. Nothing here is a binding
      offer. Work on a project starts only after a separate agreement about its scope and price.
    </p>

    <h2>Guides and other information</h2>
    <p>
      The guides are general information and do not replace advice about your own case. I keep the
      content correct as well as I can, but it may be incomplete or out of date.
    </p>

    <h2>Using the content</h2>
    <p>
      You may read, link to and share the pages. Please ask before you copy texts or pictures for
      your own use. Names, logos and pictures of client projects belong to their owners. Code on
      GitHub is covered by the licence in each repository.
    </p>

    <h2>Fair use</h2>
    <p>
      Do not try to break into the website, overload it or reach the private payment page without
      permission.
    </p>

    <h2>Links to other websites</h2>
    <p>Other websites linked from here are run by others, who are responsible for their content.</p>

    <h2>Availability and liability</h2>
    <p>
      The website is free to use and may change or be unavailable at times. As far as the law allows,
      I am not liable for damage that comes from using it. Rights that the law gives you as a consumer
      stay in place.
    </p>

    <h2>Privacy</h2>
    <p>
      The{" "}
      <Link href="/privacy" className="underline">
        privacy policy
      </Link>{" "}
      explains how data is used.
    </p>

    <h2>Questions</h2>
    <p>
      Write to{" "}
      <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
        {CONTACT_EMAIL}
      </a>
      .
    </p>
  </TextPage>
);

export default Terms;
