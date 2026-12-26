# Refresh old pages every quarter

Draft for Ongun. Nothing here has been published. This project holds no visitor numbers, so the first round starts from what is weak on the pages themselves. From the second round on, use your numbers.

## Dates for 2027

| Round | Day | Compare |
| --- | --- | --- |
| 1 | Thursday 1 April | January to March with October to December, if there is data |
| 2 | Thursday 1 July | April to June with January to March |
| 3 | Friday 1 October | July to September with April to June |
| 4 | Monday 3 January 2028 | October to December with the same months of 2026 and with the last quarter |

Plan two hours for each round.

## Find the pages that lost visitors (20 minutes)

1. Open Search Console, then **Performance**, then **Search results**.
2. Choose **Date**, then **Compare**, and set the two quarters.
3. Open the **Pages** tab and sort by the difference in clicks, largest loss first.
4. Copy the three pages with the largest loss into the log below. Leave out pages with fewer than 20 clicks in both quarters, because small changes there are chance.

Until Search Console is connected, use the visit counter that already runs on every page.

## Find the reason

| What you see | Likely reason | What to do |
| --- | --- | --- |
| Fewer impressions, same position | Fewer people search for it | Nothing, or cover the new wording |
| Position got worse | Another page answers better | Read the first three results and add what yours is missing |
| Same position, fewer clicks | The title or description is weak | Rewrite both in `lib/site.ts` |
| Two of your pages for one search | They compete with each other | Keep one and link to it from the other |
| All pages fell together | A technical problem or a search update | Check that the site works before you touch any text |

## Improve a page (30 minutes each)

- [ ] Does the short answer at the top still answer the main search? See `keywords.md`.
- [ ] Is every fact, year and link still correct?
- [ ] Add one real example from a project of the last three months.
- [ ] Remove sentences that say nothing.
- [ ] Add links from two other pages.
- [ ] Set the new date for the page in `public/sitemap.xml`. Do this only after a real change.
- [ ] Do not change the address of the page.

## Round 1: what is already known

| Page | Weak point today | Improvement |
| --- | --- | --- |
| `/faq` | "How much does a project cost?" has no range | Add a range or two examples, once you decide on them |
| `/projects` | Descriptions say what a project is, not what it changed | Add one result per project that you can prove |
| `/projects` | The Instagram bot links to an address at automatedbots.tk, while the brand now uses automated-bots.com | Check whether the old address still works, and update or remove it |
| `/resume` | The entry for Digital Strategies ends with the word "standards." twice | Remove the second one |
| `/resume` | "CS3" in the skill list probably means CSS3 | Correct it in `data.ts` |
| `/services/web3-apps` | Only one example | Add a second project or a short description of the Digital Strategies work, if you may |

## Log

| Date | Page | Clicks before | Reason | Change | Clicks 8 weeks later |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

If a page still loses after two rounds, merge it into a stronger page and redirect the old address in `next.config.js`.
