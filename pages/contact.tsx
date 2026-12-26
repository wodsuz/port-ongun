import ShortAnswer from "../components/ShortAnswer";
import TextPage from "../components/TextPage";
import { trackContactConversion } from "../lib/adConversion";
import { CONTACT_EMAIL, SOCIAL_PROFILES } from "../lib/site";

const Contact = () => (
  <TextPage>
    <ShortAnswer path="/contact" />
    <p>
      Do you have a project in mind, a question about earlier work, or a problem with a website?
      Email is the best way to reach me.
    </p>

    <h2>Email</h2>
    <p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        onClick={trackContactConversion}
        className="font-semibold underline"
      >
        {CONTACT_EMAIL}
      </a>
    </p>

    <h2>What helps me answer</h2>
    <ul className="text-list">
      <li>What you want to build, fix or automate, and who will use it</li>
      <li>The address of your current website or app, if there is one</li>
      <li>The date you have in mind and any fixed limits, such as a budget</li>
    </ul>
    <p>Please do not send passwords or other secrets by email.</p>

    <h2>Profiles</h2>
    <ul className="text-list">
      {SOCIAL_PROFILES.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
            {name}
          </a>
        </li>
      ))}
    </ul>

    <h2>Location</h2>
    <p>Poland, Europe. I work remotely with teams in Europe and the USA.</p>
  </TextPage>
);

export default Contact;
