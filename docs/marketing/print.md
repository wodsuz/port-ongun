# Cards, flyers and stickers

Draft for Ongun. Nothing was ordered or printed, and no money was spent.

**In short:** order cards. Print flyers only for a certain event. Stickers are fun, but do them last.

## The addresses for the QR codes

Each printed thing has its own short address, so you see which one brings visitors. The addresses are built into the website (`PRINTED` in `next.config.js`). They work after the next version is online.

| Thing | Address in the QR code | Leads to |
| --- | --- | --- |
| Business card | `https://www.ongundemirag.com/card` | Home page |
| Flyer | `https://www.ongundemirag.com/flyer` | [Automation time calculator](https://www.ongundemirag.com/resources/automation-time-calculator) |
| Sticker | `https://www.ongundemirag.com/sticker` | Home page |

You can change where an address leads at any time, without printing again. **Never delete one** while the paper is still in use.

**Where to see the visits:** Google Analytics shows them as source `card`, `flyer` or `sticker` with the medium `print`, once it is set up on the website. Whether your visit counter also shows the source was not checked. Open one of the addresses yourself and look.

## Make the QR codes

The pictures are not made yet. In LibreOffice Writer:

1. **Insert**, **OLE Object**, **QR and Barcode**.
2. Type in the address from the table, exactly as it is written there.
3. Error correction: **Medium**. For the sticker: **High**, because it gets scratched.

Use no online service that puts its own short address into the code. If that service closes, your cards stop working.

**Rules for printing**

- At least 2 × 2 cm on the card and the sticker, 3 × 3 cm on the flyer
- Dark on white. Do not put the code on the purple and pink gradient
- A free white edge around it, four of its small squares wide
- The readable address below it, for people without a scanner

## Business card, 85 × 55 mm

**Front**

> **Ongun Demirağ**
> Websites and automation for technical companies
>
> ongun@ongundemirag.com
> www.ongundemirag.com

**Back**

> **Is your most boring task worth automating?**
> Do the sum with me.
>
> [QR code: /card]
> ongundemirag.com/card

- Name in Kaushan Script, everything else in Arial or Segoe UI, not smaller than 8 points
- White card, name in purple `#7928ca`, a thin line with the gradient at the bottom edge
- No phone number, because the website shows none. Add one only if you want to be called
- Matt paper, so that you can write on it

Order 100 for the first time, not 500.

## Flyer, A6

Only for an event where your customer is, such as a trade fair or an evening at the chamber of commerce.

**Front**

> # 10 minutes can cost you 15 working days
>
> A task of 10 minutes, done 60 times a month, takes 120 hours a year.
>
> **Is yours worth automating?**
>
> [QR code: /flyer]
> Free calculator, no account: ongundemirag.com/flyer

**Back**

> **Three signs that a computer can do it**
> 1. The steps are always the same.
> 2. You do it every week.
> 3. It is easy to check whether the result is right.
>
> **One sign that it should not**
> You often say "it depends".
>
> Ongun Demirağ, engineer and web developer
> ongun@ongundemirag.com

Use the squares from `infographic.svg` as the picture on the front.

## Sticker, 5 × 5 cm

> **Is this worth automating?**
>
> [QR code: /sticker]
> ongundemirag.com/sticker

For your own laptop, and for people who ask for one. Do not stick it on other people's property.

## Before you print

- [ ] The new version of the website is online, and each address opens the right page.
- [ ] The code was scanned from paper, in the real size, with two different phones.
- [ ] Name with ğ, email and address are correct. Somebody else has read them.
- [ ] Colours are set for printing (CMYK). The pink looks duller on paper, so ask for a proof.
- [ ] 3 mm extra on each edge, and no text closer than 4 mm to it.

## Giving them out

- Write one word about the conversation on the card before you hand it over. People keep that card.
- Do not leave a pile on a table. Ten cards given in a conversation are worth more than 200 on a counter.
- Write to each new contact within two days.

## Measure it

| Event or place | Date | Given out | Visits from the code | Emails | Projects |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

If you use flyers at two events, compare the visits in the days after each one. For a third event, add a new address such as `/fair` to `PRINTED` first, and then print.
