# Plan for the major dependency upgrades

The last audit counted 7 packages behind by a major version. This is a plan: none of these upgrades is installed yet.
Run `npm outdated` first. It shows the exact list and the newest versions, which can differ from the ones below.

Do one step at a time, each on its own branch. After each step run `npm test`, `npm run build` and `npm run preview`,
and look at the home, projects and payment pages in light and dark mode.

| Step | Packages | Why in this order | What has to change here |
| --- | --- | --- | --- |
| 1 | `@types/node` | Types only, no effect on visitors | Choose the major version of the Node.js you build with, not simply the newest one. |
| 2 | `eslint` to 9 | The installed `eslint-config-next` 15 accepts ESLint 7, 8 and 9, so this works before Next.js moves | Replace `.eslintrc.json` with `eslint.config.mjs`, keeping `next/core-web-vitals`. Do not go past 9 until `eslint-config-next` accepts it. |
| 3 | `next` and `eslint-config-next` to 16, together | The two must have the same major version | See "Next.js 16" below. |
| 4 | `tailwindcss` to 4 | Changes the look of every page, so it should be alone | See "Tailwind CSS 4" below. |
| 5 | `typescript` | Last, because the tests depend on it | `tests/setup.js` uses `ts.transpileModule`. Check that the new version still offers it before you upgrade. |

If `npm outdated` lists another package, read its release notes and give it a step of its own.

## Next.js 16

- The installed `@opennextjs/cloudflare` accepts Next.js `>=15.5.31 <16` or `>=16.5.2`. Go straight to 16.5.2 or newer.
- `next lint` no longer exists. Change the `lint` script in `package.json` to `eslint .` (step 2 prepares this).
- `next build` uses Turbopack by default. Compare the built pages, and use `next build --webpack` if something differs.
- `tests/redirects.test.js`, `tests/headers.test.js` and `tests/pages.test.js` load files from inside `next/dist`. Those paths can move.
- Check the redirects, the security headers and the `/stat/:region` rewrite in the Cloudflare preview, not only with `next start`.

## Tailwind CSS 4

- Start with the official tool: `npx @tailwindcss/upgrade`.
- `postcss.config.js` moves to `@tailwindcss/postcss`, and `autoprefixer` can be removed.
- `styles/globals.css` moves from the `@tailwind` lines to `@import "tailwindcss"`.
- The colours in `tailwind.config.js` replace the whole `indigo` and `green` scales by extending them. Check the gradient buttons and `bg-green-500/20` on the payment page.
- Dark mode uses a class. Make sure `dark:` still follows the theme button and not only the device setting.
- The default border colour and ring width changed. Look at the cards, forms and page dividers.

## Going back

Each step changes only `package.json`, `package-lock.json` and the files named above. Revert that branch and run `npm ci`.
