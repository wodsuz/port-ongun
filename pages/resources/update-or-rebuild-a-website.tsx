import Link from "next/link";
import ProjectLinks from "../../components/ProjectLinks";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";
import { PAGES } from "../../lib/site";

const UpdateOrRebuildAWebsite = () => (
  <TextPage>
    <h1 className="text-2xl font-bold">{PAGES["/resources/update-or-rebuild-a-website"].name}</h1>
    <ShortAnswer path="/resources/update-or-rebuild-a-website" />
    <p>
      An old website is not automatically a bad one. A rebuild costs more and carries more risk than a
      repair, so it needs a clear reason.
    </p>

    <h2>Update it when</h2>
    <ul className="text-list">
      <li>Visitors find what they need and the main tasks work</li>
      <li>The problems have names: slow images, one broken form, small text on phones</li>
      <li>The software it runs on still gets security updates</li>
      <li>Someone can change it without breaking other parts</li>
    </ul>

    <h2>Rebuild it when</h2>
    <ul className="text-list">
      <li>The software it runs on no longer gets security updates and cannot be upgraded</li>
      <li>Every small change takes far longer than it should</li>
      <li>Your business has changed and the structure no longer fits it</li>
      <li>Nobody has access to the code or the accounts any more</li>
    </ul>

    <h2>There is a middle way</h2>
    <p>
      Many sites can be replaced one part at a time. New pages use current technology while the old
      ones stay online. You see results early and can stop at any point.
    </p>

    <h2>Before a rebuild, protect what works</h2>
    <ul className="text-list">
      <li>List the pages that bring in visitors and keep their content</li>
      <li>Send every old address to the matching new one, so links and search results still work</li>
      <li>Keep a full copy of the old site and its data</li>
      <li>Note today&apos;s loading speed and number of enquiries, so you can compare later</li>
    </ul>

    <h2>An example from my own projects</h2>
    <p>This product kept growing step by step, and got a new name on the way:</p>
    <ProjectLinks ids={[22]} />

    <p>
      Are you not sure which one fits?{" "}
      <Link href="/contact" className="underline">
        Send me the address of your website
      </Link>{" "}
      and tell me what bothers you most.
    </p>
  </TextPage>
);

export default UpdateOrRebuildAWebsite;
