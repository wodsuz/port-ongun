import Link from "next/link";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";
import { PAGES } from "../../lib/site";

const PrepareAWebProject = () => (
  <TextPage>
    <h1 className="text-2xl font-bold">{PAGES["/resources/prepare-a-web-project"].name}</h1>
    <ShortAnswer path="/resources/prepare-a-web-project" />
    <p>
      A developer can only give a useful quote when the goal is clear. You do not need a technical
      document. One page with the points below is enough for a good first talk. You can write it into the{" "}
      <Link href="/resources/project-brief-template" className="underline">
        free project brief template
      </Link>
      .
    </p>

    <h2>1. The goal, in one sentence</h2>
    <p>
      Write down what should be different after the project. &ldquo;Customers can book a visit
      without calling us&rdquo; says more than &ldquo;we need a modern website&rdquo;.
    </p>

    <h2>2. The people who will use it</h2>
    <p>
      Name each group and the one thing it must be able to do. A visitor, a customer with an
      account and a colleague who edits texts have different needs, and each group adds work.
    </p>

    <h2>3. Must have, and can wait</h2>
    <p>
      Split your wishes into two lists. The first version should hold only what the goal needs. A
      small version that is online teaches you more than a large one that is still being built.
    </p>

    <h2>4. What you already have</h2>
    <ul className="text-list">
      <li>The domain name and who can change its settings</li>
      <li>Logo, colours, texts and photos you are allowed to use</li>
      <li>Systems the site must work with, such as a CRM, a shop or a calendar</li>
      <li>Two or three websites you like, with a note on what you like about them</li>
    </ul>

    <h2>5. Limits</h2>
    <p>
      Share the date you need, the reason for it, and the budget range you can work with. Limits
      help to choose the right solution early.
    </p>

    <h2>6. Life after launch</h2>
    <p>
      Decide who will change texts, who will install updates and who owns the accounts and the code.
      Keep the domain, hosting and code accounts in your own name.
    </p>

    <p>
      Do you have your page ready?{" "}
      <Link href="/contact" className="underline">
        Send it to me
      </Link>{" "}
      and ask for a quote.
    </p>
  </TextPage>
);

export default PrepareAWebProject;
