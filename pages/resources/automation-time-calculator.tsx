import Link from "next/link";
import AutomationCalculator from "../../components/AutomationCalculator";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";
import { PAGES } from "../../lib/site";

const AutomationTimeCalculator = () => (
  <TextPage>
    <h1 className="text-2xl font-bold">{PAGES["/resources/automation-time-calculator"].name}</h1>
    <ShortAnswer path="/resources/automation-time-calculator" />
    <p>
      How many hours does a repeated task really cost you, and when would an automation pay for itself?
      Change the example numbers to your own. The calculator is free, needs no account, and keeps what
      you type in your browser.
    </p>

    <AutomationCalculator />

    <h2>How it is calculated</h2>
    <ul className="text-list">
      <li>By hand: minutes for one run, times the runs in a month, times 12 months</li>
      <li>Saved each month: the time by hand, minus the time to look after the automation</li>
      <li>Paid back: the hours to build it, divided by the hours saved each month</li>
    </ul>

    <h2>What the numbers leave out</h2>
    <p>
      Hours are not everything. A task that causes mistakes, or that keeps someone from better work, can
      be worth automating even when it pays back slowly. A task that changes every month may not be, even
      when the numbers look good. The guide{" "}
      <Link href="/resources/when-to-automate-a-task" className="underline">
        {PAGES["/resources/when-to-automate-a-task"].name}
      </Link>{" "}
      covers these questions.
    </p>

    <p>
      Not sure how long it would take to build?{" "}
      <Link href="/contact" className="underline">
        Describe the task to me
      </Link>{" "}
      and ask for an estimate.
    </p>
  </TextPage>
);

export default AutomationTimeCalculator;
