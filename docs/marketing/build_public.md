# Build in public

Draft for Ongun. Nothing here has been published. Every number comes from the history of this repository, counted on 27 December 2026. Fields in [brackets] are for you to fill in.

**The idea:** one post a week with a number, a mistake or a decision from your own projects. People trust a developer who shows what went wrong.

## The rhythm

| When | What | Time |
| --- | --- | --- |
| During the week | Write one line whenever something surprises you | 1 minute |
| Friday | Choose one line and fill in the template below | 20 minutes |
| The next Wednesday | Publish it on LinkedIn. `calendar.md` has its LinkedIn post on Tuesday, so if two in a row are too many, let this one replace it | 5 minutes |

## The template

> **This week on [project]**
>
> Number: [one number and what it was before]
> Mistake: [what went wrong and how I noticed it]
> Decision: [what I chose, and what I gave up for it]
>
> Next week: [one thing]

Two of the three lines are enough. If nothing happened, say what you decided **not** to do.

## Facts you can use

| Fact | Where it comes from |
| --- | --- |
| First version on 5 January 2022, 72 saved versions since then | `git log` |
| No change between 12 October 2024 and 6 August 2026, almost 22 months | `git log` |
| 38 public pages today | `public/sitemap.xml` |
| 8 portraits: 5.3 MB before, 0.43 MB as WebP | Commit `c5ca934` of 23 December 2026 |
| Largest portrait: 1,485 KB before, 59 KB as WebP | The same commit |
| Moved from Vercel to Cloudflare Workers on 25 November 2026 | Commit `93ed603` |
| Next.js 15 and React 19 since 6 August 2026 | Commit `6e00035` |
| The project had no automatic tests until 25 December 2026 | Commit `8b863cf` |

Count again before you publish. Numbers in a repository change every week.

## Six posts, ready to adapt

**Week 1: the number**

> The photos of me on my own website weighed 5.3 MB.
>
> My own guide names slow pictures as a reason to repair a website. And one portrait of mine alone was 1.5 MB, on a page that shows it as a small circle.
>
> Now all eight together are 0.43 MB. Same photos, right size, WebP instead of JPG.
>
> Check yours: open your home page, press F12, choose "Network" and sort by size. What is on top?

**Week 2: the mistake**

> I did not touch my own website for almost 22 months.
>
> It was not broken, so I did not look. When I came back, it needed the jump to Next.js 15 and React 19 at once, instead of small steps.
>
> My rule now: one fixed date every three months, also when nothing seems wrong.
>
> When did you last update the site you do not think about?

**Week 3: the decision**

> I moved my website from Vercel to Cloudflare Workers.
>
> What I had to change: an adapter for Next.js, the deployment scripts, and the pictures. Image optimisation on the server is off, so I prepare small pictures myself.
>
> What I gave up: [one thing you miss].
> Why I did it anyway: [your real reason].

**Week 4: what I left out**

> The calculator on my website could ask for your email address before it shows the result. Many do.
>
> Mine does not. No account, and the numbers you type stay in your browser.
>
> The price: I do not know who uses it. I can live with that.

**Week 5: tests, late**

> My website ran for almost five years without a single automatic test.
>
> I added them in December. They check boring things: does every page have its own title, does every link lead somewhere, does the private page stay closed without the password.
>
> Boring is the point. I would rather hear it from a test than from a client.

**Week 6: working with an AI assistant**

> A large part of the last changes on my website was written with an AI assistant. I decide what gets built and I read the result.
>
> What it is good at: [your example].
> Where I had to correct it: [your example].
>
> I would rather say this openly than let people guess.

Publish week 6 only when both examples are real. If someone asks about the AI assistant under another post, answer in the same way.

## More questions for later weeks

- Which project on your list would you build differently today?
- What did you automate that was not worth it?
- How many people used the calculator this month?
- What did a client ask that you could not answer?
- Which page did nobody read, and what did you do with it?

## What stays private

- Names, numbers and screens of clients, unless they agreed in writing
- Everything from Web Scribble
- Passwords, keys, the payment page, and weak points that are not fixed yet
- Income, unless you decide to share it on purpose. You cannot take it back

## Log

| Week | Topic | Number shared | Real answers | Visits to the website | Messages about a project |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

After eight weeks, keep the kind of post that people answered: number, mistake or decision.
