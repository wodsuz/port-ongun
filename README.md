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

# Tests

`npm test`

# Thanks to youtube videos and tutorials

- Especially Backbench Coder's Developer Portfolio video - https://www.youtube.com/watch?v=atebfXxl9B4
