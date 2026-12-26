import Link from "next/link";
import ProjectLinks from "../../components/ProjectLinks";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";
import { PAGES } from "../../lib/site";

const CHAPTERS = [
  { id: "need", title: "1. Decide whether you need a new website" },
  { id: "goal", title: "2. Choose one goal and one reader" },
  { id: "pages", title: "3. Plan the pages" },
  { id: "products", title: "4. Show technical products so buyers find them" },
  { id: "way", title: "5. Website builder, shop system or custom site?" },
  { id: "cost", title: "6. What makes a website cheap or expensive" },
  { id: "developer", title: "7. Choose the person who builds it" },
  { id: "texts", title: "8. Prepare texts, pictures and languages" },
  { id: "found", title: "9. Help people find it" },
  { id: "launch", title: "10. Check it before it goes online" },
  { id: "after", title: "11. Look after it" },
];

const Chapter = ({ id }: { id: string }) => <h2 id={id}>{CHAPTERS.find((chapter) => chapter.id === id).title}</h2>;

const CompanyWebsiteGuide = () => (
  <TextPage>
    <h1 className="text-2xl font-bold">{PAGES["/resources/company-website-guide"].name}</h1>
    <ShortAnswer path="/resources/company-website-guide" />
    <p>
      This guide is for people who run a company and look after the website on the side. It follows the
      order in which the questions come up. You can read it from start to end or jump to the chapter you
      need. The{" "}
      <Link href="/glossary" className="underline">
        glossary
      </Link>{" "}
      explains the technical words.
    </p>

    <nav aria-label="Chapters" className="p-4 bg-gray-200 rounded-lg dark:bg-dark-200">
      <ul className="space-y-1">
        {CHAPTERS.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`} className="underline">
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>

    <Chapter id="need" />
    <p>
      An old look alone is a weak reason for a new website. Good reasons are that buyers cannot find your
      products, that the site is hard to read on a phone, that nobody can change it any more, or that its
      software no longer gets security updates. If the problems can be named one by one, a repair is
      often enough. The guide{" "}
      <Link href="/resources/update-or-rebuild-a-website" className="underline">
        {PAGES["/resources/update-or-rebuild-a-website"].name}
      </Link>{" "}
      helps you decide.
    </p>

    <Chapter id="goal" />
    <p>
      A website that should do everything does nothing well. Finish this sentence before you talk about
      design: &ldquo;After visiting our website, a [reader] should [do one thing].&rdquo;
    </p>
    <ul className="text-list">
      <li>A purchasing manager should ask for a quote for the right product</li>
      <li>An engineer should find the data sheet without calling</li>
      <li>A dealer abroad should see that we export, and whom to contact</li>
    </ul>
    <p>
      Choose the most important sentence. It decides what comes first on the home page, and it gives you
      something to measure later.
    </p>

    <Chapter id="pages" />
    <p>Most small companies need fewer pages than they expect. A good start is:</p>
    <ul className="text-list">
      <li>
        <b>Home:</b> what you make, for whom, and the next step. A stranger should understand it in a few
        seconds.
      </li>
      <li>
        <b>Products or services:</b> one page for each group that customers buy for a different reason
      </li>
      <li>
        <b>Proof:</b> finished projects, certificates you really hold, and industries you supply
      </li>
      <li>
        <b>About:</b> who is behind the company, where it is, and since when
      </li>
      <li>
        <b>Contact:</b> a person or department, email, phone, address and opening hours
      </li>
      <li>
        <b>Legal pages:</b> privacy policy and the company details your country asks for
      </li>
    </ul>
    <p>
      Leave out a news section unless someone will really write for it. A last entry from three years ago
      makes a healthy company look closed.
    </p>

    <Chapter id="products" />
    <p>
      Technical buyers compare. They look for sizes, materials, tolerances, standards and quantities, and
      leave when they find only adjectives. For each product, show:
    </p>
    <ul className="text-list">
      <li>The name and number that customers use in their emails, not only the internal one</li>
      <li>A photo that shows the size or the use of the product</li>
      <li>The data in a table on the page, and the data sheet as an extra download</li>
      <li>What it is used for, and what it is not suitable for</li>
      <li>A button to ask about exactly this product</li>
    </ul>
    <p>
      Data that exists only inside a PDF or a picture is hard to read on a phone and harder to find in a
      search. If you have hundreds of products, keep them in one list and let the website build the pages
      from it. Then a change is made once.
    </p>

    <Chapter id="way" />
    <ul className="text-list">
      <li>
        <b>A website builder</b> fits when a few pages of text and pictures are enough and you want to
        change them yourself every week.
      </li>
      <li>
        <b>A standard shop system</b> fits when you sell a normal range of your own products online.
      </li>
      <li>
        <b>A custom site</b> fits when the catalogue, the design or a connection to another system does
        not fit into a template.
      </li>
    </ul>
    <p>
      Start with the simplest one that reaches your goal. The page about{" "}
      <Link href="/services/company-websites" className="underline">
        company websites
      </Link>{" "}
      shows examples of custom sites, and the page about{" "}
      <Link href="/services/online-shops-and-marketplaces" className="underline">
        online shops and marketplaces
      </Link>{" "}
      explains what selling online adds.
    </p>
    <p>Three custom company sites I have built, for three kinds of products:</p>
    <ProjectLinks ids={[9, 27, 13]} />

    <Chapter id="cost" />
    <p>
      The number of pages matters less than most people think. These points change the price much more:
    </p>
    <ul className="text-list">
      <li>Each kind of page that needs its own layout</li>
      <li>Each connection to another system, such as a stock list or a customer database</li>
      <li>Each group of people that needs its own sign-in</li>
      <li>Each extra language, because texts must be translated and kept up to date</li>
      <li>Texts and photos that do not exist yet</li>
      <li>Decisions that change after the work has started</li>
    </ul>
    <p>
      Add the yearly costs as well: domain name, hosting, paid tools and someone&apos;s time for
      updates. Compare offers over three years, not only for the first invoice.
    </p>

    <Chapter id="developer" />
    <p>Send the same description to everyone you ask. Then compare the answers with these questions:</p>
    <ul className="text-list">
      <li>Did they ask about your goal before they named a price?</li>
      <li>Can you visit websites they built, and are those sites easy to use on your phone?</li>
      <li>Does the offer say what is not included?</li>
      <li>Who owns the domain name, the hosting account and the code? It should be you.</li>
      <li>Who fixes a problem after launch, and what does that cost?</li>
    </ul>
    <p>
      The guide{" "}
      <Link href="/resources/prepare-a-web-project" className="underline">
        {PAGES["/resources/prepare-a-web-project"].name}
      </Link>{" "}
      lists the six points a description needs, and the{" "}
      <Link href="/resources/project-brief-template" className="underline">
        free project brief template
      </Link>{" "}
      has a field for each of them.
    </p>

    <Chapter id="texts" />
    <p>
      Missing texts and photos are a common reason for delays. Start with them early, and write the way
      you talk to a customer. Say what a product does before you say how good it is.
    </p>
    <ul className="text-list">
      <li>Use your own photos of products, people and machines. Buyers recognise stock pictures.</li>
      <li>Check that you are allowed to use every picture and every customer logo.</li>
      <li>
        For another language, translate the pages that sell first. Let someone who speaks the language
        and knows the product read them.
      </li>
      <li>Do not mix languages on one page. Give each language its own address.</li>
    </ul>

    <Chapter id="found" />
    <p>People find a company website through a search, a recommendation or a link. For all three:</p>
    <ul className="text-list">
      <li>Give each page its own title with the words your customers use</li>
      <li>Answer the main question of the page in the first sentences</li>
      <li>Keep name, address and phone number the same on your website and in every directory</li>
      <li>Give search engines a list of your pages, called a sitemap</li>
      <li>Ask partners and associations that already name you to add a link</li>
    </ul>
    <p>
      Nobody can promise you the first place in the search results. Be careful with offers that do.
    </p>

    <Chapter id="launch" />
    <ul className="text-list">
      <li>Open every page on a real phone, with mobile data instead of the office network</li>
      <li>Send yourself a message through every form, and check that it arrives</li>
      <li>Let someone outside the company find one product and the phone number while you watch</li>
      <li>Check that all old addresses lead to the matching new page</li>
      <li>Check that the address starts with https and shows no warning</li>
      <li>Read the privacy policy: does it name every tool the site really uses?</li>
      <li>Store the passwords for domain, hosting and website where two people can reach them</li>
    </ul>

    <Chapter id="after" />
    <p>A website is not finished on the day it goes online. Put these dates in your calendar:</p>
    <ul className="text-list">
      <li>
        <b>Every month:</b> install updates, test the contact form, answer what people asked
      </li>
      <li>
        <b>Every three months:</b> look at which pages people visit, and improve the weakest important one
      </li>
      <li>
        <b>Every year:</b> check prices, photos, people and legal pages, and renew the domain name
      </li>
    </ul>
    <p>
      If the same request arrives by email again and again, put the answer on the website. If someone
      copies data from the website into another system by hand, find out{" "}
      <Link href="/resources/when-to-automate-a-task" className="underline">
        whether that is worth automating
      </Link>
      .
    </p>

    <p>
      Would you like a second opinion on your plan?{" "}
      <Link href="/contact" className="underline">
        Send me your goal and the address of your website
      </Link>{" "}
      and ask for a quote.
    </p>
  </TextPage>
);

export default CompanyWebsiteGuide;
