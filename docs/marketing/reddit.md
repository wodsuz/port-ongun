# Reddit

Draft for Ongun. No account was created and nothing was posted. The names of the communities come from general knowledge. Their rules were **not checked online**, so read them before your first comment.

**In short:** help for six weeks, then mention your own work only where it answers the question, and always say that it is yours.

## Three communities

| Community | Who asks there | What you can answer from experience |
| --- | --- | --- |
| r/smallbusiness | Owners of small companies | Website plans, quotes, who owns the domain, which office task to automate |
| r/selenium | People who write browser scripts in Python | Elements that are not found, waiting, scripts that break after an update. You built the bots on your projects page with it |
| r/nextjs | Developers who build with Next.js | Moving a site from Vercel to Cloudflare Workers, upgrades. This website has done both |

Your customer is in the first one. The other two build your name among developers, who sometimes recommend someone.

**Before you join, check for each one:**

- [ ] What do the rules say about links, own projects and self-promotion?
- [ ] Is there a weekly thread for own projects?
- [ ] Were there new questions with real answers this week?

If one fails, take another one, for example r/webdev or r/automation.

## Profile

| Field | Text |
| --- | --- |
| User name | Your choice. `wodsuz`, the name you use on GitHub, makes it clear that you are the same person |
| Profile text | The bio in `bio.md` |
| Link | https://www.ongundemirag.com |

Use one account only. Never vote for your own posts from a second one, and never ask friends to do it.

## The plan

| Weeks | What you do | Links to your own pages |
| --- | --- | --- |
| 1 and 2 | Read. Answer two questions a week | None |
| 3 to 6 | Answer three questions a week, completely | None |
| From 7 | Go on answering. Mention your work when it is the answer | At most one in ten comments |

About 30 minutes a week, best on two fixed days.

## A good answer

1. The answer in the first sentence.
2. The reason, or how you noticed it yourself.
3. The case in which your advice is wrong.

No greeting, no "great question", no signature.

## Six answers to adapt

They answer questions that come up often. Change them to fit the real question. Never paste the same text twice.

**r/smallbusiness: "I got three quotes and they are completely different"**

> They probably priced three different websites. Write one page with your goal, who will use it, what it must have on day one, what can wait, and your budget range. Send the same page to all three and ask what is *not* included.
>
> The number of pages matters less than you would think. Different layouts, connections to other systems and extra languages cost more.

**r/smallbusiness: "Should I automate this?"**

> Do the sum first: minutes per run × runs per month × 12, divided by 60. Ten minutes, 60 times a month, is 120 hours a year. Then guess the hours to build it, and add an hour a month to keep it working.
>
> If the steps change every time, I would leave it alone, whatever the sum says.

**r/smallbusiness: "My web designer is not answering any more"**

> Find out first in whose name the domain is. Look for the yearly invoice, or look it up in the public register. If it is yours, the rest can be rebuilt. Copy all texts and pictures today, while the site is still online.

**r/selenium: "My script worked yesterday and now it finds nothing"**

> Search for the visible text or the label of the button instead of its position in the page. Positions change with every redesign, words rarely do. And wait for the element, not for a fixed number of seconds.
>
> If the site has an API, I would change to that. A browser script will break again.

**r/selenium: "How do I stop it from doing things twice?"**

> Write down each finished item before you start the next one, in a file or a table, and check that list first. Then you can stop and restart at any point. For messages or payments I would also add a limit per run.

**r/nextjs: "Is it possible to leave Vercel?"**

> Yes. My own site moved from Vercel to Cloudflare Workers with the OpenNext adapter. Things to test there: redirects, response headers and images. I switched off image optimisation and serve small WebP files instead. `next start` on your computer does not show everything, so use the preview of the adapter.

## When you mention your own work

From week 7, and only if the rules allow it. The first sentence says that it is yours.

**The calculator**

> I built a small free calculator for exactly this question, so I am biased. It needs no account and shows the formula: https://www.ongundemirag.com/resources/automation-time-calculator
>
> Without it: [the sum for this person, written out].

**The project brief**

> Disclosure: this one is mine. A one-page brief as a Word file, free and without an email address: https://www.ongundemirag.com/resources/project-brief-template. Any list with goal, users, must-haves and budget does the same job.

**The open code**

> I am the author of EasyApplyJobsBot, a Selenium project on GitHub, so I ran into this myself: https://github.com/wodsuz/EasyApplyJobsBot. [What you learned, in two sentences.]

If someone asks about using that bot, say it openly: automated use can be against the terms of a job website and can cost the account.

**Never write** "I found this great tool", "check out my website" or "send me a message for a quote".

## If a comment is removed

Read the rule, thank the moderator and do not post it again. Do not argue in public.

## Log

| Date | Community | Question | Own link? | Reactions | Contact from it |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

After three months, keep the one community where your answers led to conversations.
