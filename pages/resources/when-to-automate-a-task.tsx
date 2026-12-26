import Link from "next/link";
import ProjectLinks from "../../components/ProjectLinks";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";
import { PAGES } from "../../lib/site";

const WhenToAutomateATask = () => (
  <TextPage>
    <h1 className="text-2xl font-bold">{PAGES["/resources/when-to-automate-a-task"].name}</h1>
    <ShortAnswer path="/resources/when-to-automate-a-task" />
    <p>
      Copying data between two websites, filling in the same form, downloading the same report: a
      script can do many of these jobs. Not every one is worth it. These questions help you decide.
    </p>

    <h2>How much time does it take today?</h2>
    <p>
      Multiply the minutes for one run by the number of runs in a year. Compare that with the time to
      build the automation and to look after it. A five-minute task done once a month rarely pays
      back. The same task done twenty times a day often does. The free{" "}
      <Link href="/resources/automation-time-calculator" className="underline">
        automation time calculator
      </Link>{" "}
      does the sum for you.
    </p>

    <h2>Are the steps always the same?</h2>
    <p>
      Write the steps down as if you were explaining them to a new colleague. If you keep writing
      &ldquo;it depends&rdquo;, a person should still make that decision, and the script can prepare
      the rest.
    </p>

    <h2>Is there an official connection?</h2>
    <p>
      Many services offer an API, which is a door made for other programs. Use it when it exists. It
      is faster and breaks less often than a script that clicks through pages in a browser.
    </p>

    <h2>Is it allowed?</h2>
    <p>
      Read the terms of the website you want to automate. Some forbid automated use and can close an
      account. Take extra care when the data is about people.
    </p>

    <h2>What happens when it fails?</h2>
    <p>
      Websites change, and a browser script can stop working from one day to the next. Plan for it: the
      automation should report a failure, never repeat a payment or a message by accident, and leave
      you a way to do the job by hand.
    </p>

    <h2>A good first step</h2>
    <p>
      Automate one small part, let it run next to the manual work for a while and compare the results.
      Extend it only when they match.
    </p>

    <h2>Two examples from my own projects</h2>
    <p>Both take over steps that people otherwise repeat by hand many times:</p>
    <ProjectLinks ids={[3, 10]} />

    <p>
      You can see more automation tools I have built among{" "}
      <Link href="/projects" className="underline">
        my projects
      </Link>
      , or{" "}
      <Link href="/contact" className="underline">
        describe your task to me
      </Link>
      .
    </p>
  </TextPage>
);

export default WhenToAutomateATask;
