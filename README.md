# Ongun Demirağ - www.ongundemirag.com

## Portfolio website for Ongun Demirag

- Live version avalible on: www.ongundemirag.com

## How it looks

![Animation](https://user-images.githubusercontent.com/34207598/149974238-09e4ece2-38f4-45c6-a2f9-991b17d3e150.gif)
![FireShot Capture 018 - Ongun Demirağ - 1_2022 - www ongundemirag com](https://user-images.githubusercontent.com/34207598/149514834-2a760ea4-ecbf-470e-afe8-24aca73606b8.png)
![FireShot Capture 017 - Ongun Demirağ - 1_2022 - www ongundemirag com](https://user-images.githubusercontent.com/34207598/149514843-1e297a1f-8ac4-4d1c-859c-07a138e49d0f.png)

## Features

- Fully mobile responsive & friendly,
- Graident colour design,
- Dark & Light theme,
- SEO optimized & Google analytics enabled,
- 3 sections, About, Resume and Project page,
- About page: Next.js asyn image load, brief abilities, self introduction,
- Resume page: Education & Experinece panel with animation,
- Resume page: Skills & Softwares slide loading animation,
- Projects page: Each self,personal projects displayed as grid with summary,
- Grid, flex, block and layout schematic & practises,
- BEM - Blocks, Elements and Modifiers CSS naming technique,
- Integrated to Github Pages and .com domain,
- Crossbrowser adaptibility,
- Displays updated and current time on top tab
- Icons: React Icons + Simple Icons

## Technologies

- Next.js v.12
- React.js v.17
- Tailwind Css v.3
- Framer motion animation v.5
- Typescript v.4
- Git v.2
- Node.js v.13
- Vercel v.23

## Softwares

- VS Code
- Firefox v.95
- Chrome v.97

## Contact

- [My Linkedin](https://www.linkedin.com/in/ongun-demirag/)
- [My Github](https://github.com/wodsuz)
- [My Hackerrank](https://www.hackerrank.com/wodsuz)
- Email: ongun.demirag@gmail.com

## Lighthouse Report

![light-house-report](https://user-images.githubusercontent.com/34207598/149515949-fd9d77ee-226e-4911-b5c8-f773c53f68a4.png)

## Mobile view

![FireShot Capture 020 - Ongun Demirağ - 1_2022 - www ongundemirag com](https://user-images.githubusercontent.com/34207598/149514885-8d5e90ff-cb34-4afe-83cd-017fe2a8161a.png)

# Update

Update npm: `npm update`

# Google Ads conversion tracking

Off until both settings exist when the site is built (they are public values, read at build time):

- `NEXT_PUBLIC_GOOGLE_ADS_ID`: the Google Ads tag ID, starts with `AW-`
- `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`: the label of the contact conversion

Visitors are asked first. After they allow it, a click on "Email me now!" or on the address on the contact page is sent as a conversion.

# Google Search Console

- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: the `content` value of the HTML tag that Search Console shows (read at build time)

After the site is verified, send `https://www.ongundemirag.com/sitemap.xml` under Sitemaps.

# Newsletter

The sign-up form in the footer stays hidden until all three settings exist on the server (keep the key secret):

- `BREVO_API_KEY`: the API key of the Brevo account
- `BREVO_LIST_ID`: the number of the contact list
- `BREVO_CONFIRM_TEMPLATE_ID`: the number of the double opt-in confirmation template

Brevo asks each person to confirm by email first. Keep the unsubscribe link in every campaign.

Brevo is also the one place for contacts and what they agreed to. Before you set the three settings, create these contact attributes in Brevo (Contacts, Settings, Contact attributes). The form fills them in with every sign-up:

- `CONSENT_TEXT` (text): the exact words the person agreed to, from `lib/newsletter.ts`
- `CONSENT_DATE` (date): the day of the sign-up
- `CONSENT_PAGE` (text): the page the person was on

Add people you know from emails or meetings only when they agreed to it, and fill in the same three attributes by hand.

# Prices

The price section on `/services` stays hidden until at least one price is set. Write each one the way visitors should see it, with the currency (public values, read at build time):

- `NEXT_PUBLIC_PRICE_COMPANY_WEBSITE`: where a company website starts
- `NEXT_PUBLIC_PRICE_WEB_APP`: where a web app or dashboard starts
- `NEXT_PUBLIC_PRICE_AUTOMATION`: where a browser automation starts

Read what each plan includes in `lib/prices.ts` first. Visitors will hold you to it.

# Live chat

The chat button below the email button stays hidden until this setting exists (a public value, read at build time):

- `NEXT_PUBLIC_CRISP_WEBSITE_ID`: the website ID from Crisp (Settings, Website Settings, Setup instructions)

Crisp loads only after a visitor clicks the button. In Crisp, set your hours, so visitors are asked for an email address when you are away.

# Home page experiment

The main button on the home page has two texts (`lib/homeExperiment.ts`). While `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set, half of the visits see each one. Nothing is stored on the visitor's device.

1. In Google Analytics, add `home_version` as a custom dimension for events.
2. For each version, divide the number of `home_version_click` events by the number of `home_version_shown` events.
3. Wait until each version has at least 100 clicks, or eight weeks have passed. With fewer clicks the difference is probably chance.
4. Set `NEXT_PUBLIC_HOME_VERSION` to `a` or `b` and build again. Everyone then sees the winner and the experiment stops.

# Telling search engines about changes

When you change a page, set its `lastmod` date in `public/sitemap.xml`. `npm run deploy` then sends the pages changed in the last 3 days to IndexNow (Bing and others; Google does not take part). If you deploy in another way, run `npm run indexnow` afterwards. `npm run indexnow -- --all` sends every page.

# Sharing pictures

`npm run share-images` draws a picture with the title of each page into `public/images/share`. Commit that folder. Until it exists, shared pages show the profile photo. Run it again after you add a page or change a title in `lib/site.ts`.

# Tests

`npm test`

# Thanks to youtube videos and tutorials

- Especially Backbench Coder's Developer Portfolio video - https://www.youtube.com/watch?v=atebfXxl9B4
