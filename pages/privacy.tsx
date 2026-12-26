import TextPage from "../components/TextPage";
import { adsEnabled } from "../lib/adConversion";
import { chatEnabled } from "../lib/chat";
import { CONTACT_EMAIL } from "../lib/site";

const analyticsEnabled = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

const Privacy = () => (
  <TextPage>
    <p>Last updated: 27 December 2026</p>
    <p>
      This page explains which data this website uses and why. Ongun Demirağ, based in Poland, is
      responsible for it. For any question or request, write to{" "}
      <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
        {CONTACT_EMAIL}
      </a>
      .
    </p>

    <h2>Visiting the website</h2>
    <p>
      Cloudflare hosts this website. To deliver the pages and keep them safe, it handles technical
      data such as your IP address, your browser type, the page you asked for and the time.
    </p>

    <h2>Visit counter</h2>
    <p>
      A script from ai-project-manager.ongun-demirag.workers.dev counts visits and records how the
      pages are used, so the website can be improved. It sets no cookies.
    </p>

    {analyticsEnabled ? (
      <>
        <h2>Google Analytics</h2>
        <p>
          This website uses Google Analytics to see which pages are read and how visitors find them.
          It sets cookies whose names start with _ga and sends data about your visit to Google.
        </p>
        <p>
          The home page may show one of two texts on its main button. Google Analytics counts how often
          each text is shown and clicked, so the clearer one can stay.
        </p>
      </>
    ) : null}

    {adsEnabled ? (
      <>
        <h2>Google Ads</h2>
        <p>
          If you allow it, Google Ads cookies measure whether an ad led to an email. They stay off
          unless you agree. You can change your choice at any time with the &ldquo;Ad cookies&rdquo;
          button.
        </p>
      </>
    ) : null}

    <h2>When you send an email</h2>
    <p>
      Your address and your message are used to answer you and, if we work together, to carry out the
      project. They are kept for as long as that needs, or as long as the law requires.
    </p>

    {chatEnabled ? (
      <>
        <h2>Live chat</h2>
        <p>
          The chat is run by Crisp. It loads only after you click the chat button. Crisp then handles
          your messages, technical data such as your IP address, and an email address if you give one.
          It sets cookies, so your conversation is still there when you come back. The messages are used
          to answer you.
        </p>
      </>
    ) : null}

    <h2>Newsletter</h2>
    <p>
      If you sign up for the newsletter, your email address is stored with Brevo, the service that
      sends the emails. The text you agreed to, the date and the page you were on are stored with it,
      as proof of your consent. You join the list only after you confirm your address. This is based
      on your consent. You can withdraw it at any time with the unsubscribe link in every email.
    </p>

    <h2>Stored in your browser</h2>
    <ul className="text-list">
      <li>Your choice of light or dark theme</li>
      <li>A note that you have seen the offer on a guide or service page, so it is not shown again</li>
      {adsEnabled ? <li>Your choice about ad cookies</li> : null}
      {chatEnabled ? <li>Cookies from Crisp, once you open the chat</li> : null}
      <li>
        A sign-in cookie for the private payment page. It is set only after the right password and
        ends after 8 hours.
      </li>
    </ul>

    <h2>Why this is allowed</h2>
    <p>
      Running, protecting and improving the website is a legitimate interest. Answering your
      {chatEnabled ? " email or chat message" : " email"} is a step towards an agreement you asked for, or a legitimate interest. The newsletter
      {adsEnabled ? " and ad cookies need" : " needs"} your consent.
    </p>

    <h2>Who receives data</h2>
    <p>
      Only the services named on this page, for the purposes described here. Some of them may handle
      data outside the European Economic Area. Your data is not sold.
    </p>

    <h2>Your rights</h2>
    <p>
      You can ask to see, correct, delete or receive your data, to limit its use, and you can object
      to its use. Write to the address above. You can also complain to your data protection
      authority. In Poland that is the President of the Personal Data Protection Office (UODO).
    </p>

    <h2>Links to other websites</h2>
    <p>
      This website links to others, such as LinkedIn, GitHub and Google Drive. Their own privacy
      policies apply there.
    </p>
  </TextPage>
);

export default Privacy;
