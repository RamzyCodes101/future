# Accra Creatives: a directory website (Version 1)

A website where people in Accra can find photographers, videographers and
graphic designers, see their work, compare prices in cedis, and contact
them on WhatsApp.

It is built with plain HTML, CSS and JavaScript. That means no frameworks,
no build step and no server, so it stays light on mobile data and you
can host it for free.

## The four files, and what each one does

Think of a website like a house:

| File | Like… | What it does |
|---|---|---|
| `index.html` | The walls and rooms | The structure: header, search box, filters, "How it works", join form, footer. |
| `style.css` | The paint and furniture | How it looks: colours, fonts, spacing, and how it rearranges on phones. |
| `data.js` | The people living there | **All the content**: your settings, the list of fields and areas, and every creative's profile. |
| `app.js` | The electricity | What it does: draws the cards, runs the filters, opens profiles, builds WhatsApp links, handles the join form. |

Most of the time you will **only edit `data.js`**.

## How the main features work

**1. Showing creatives.** `app.js` goes through the `CREATIVES` list in
`data.js` and turns each one into a card using the `card()` function.

**2. Filters and search.** Everything the visitor picks (field, area,
budget and so on) is stored in one object called `state`. Every time
they change something, `render()` runs again. It keeps only the creatives
that pass the `matches()` check, sorts them, and redraws the cards.

**3. WhatsApp buttons.** WhatsApp has a free link format:

```
https://wa.me/233241234567?text=Hello...
```

Clicking it opens WhatsApp with that number and the message already
typed. The `waLink()` function builds these links. 233 is Ghana's
country code, and the leading 0 of the local number is dropped.

**4. Profile links you can share.** Each profile has its own address, for
example `yoursite.com/#p-ama-owusu`. A creative can post that link on
Instagram, and it opens straight to their profile.

**5. The join form.** Version 1 has no database, so when a creative fills
in the form, the site writes a ready-made WhatsApp message to **you**
(the number in `SITE.adminWhatsApp`). You then call them to verify, and
add them to `data.js` yourself. This is slow, but it means you check
every listing, which builds trust.

**6. The pictures.** Real photos are not added yet. Each creative gets a
simple drawn picture (a landscape, a film frame or a poster) made in
code by the `art()` function. Swap these for real photos when creatives
send them (see "Next steps").

## How to add a creative

1. Open `data.js`.
2. Copy one whole `{ ... },` block inside `CREATIVES`.
3. Paste it below the last one and change the details. Keep the quotes
   and commas exactly as they are.
4. Make sure the `id` is unique, in lowercase with hyphens, like `'kofi-mensah'`.
5. Write WhatsApp numbers as `233` followed by the number without the
   first 0: `024 123 4567` becomes `'233241234567'`.
6. Save and refresh the page.

**Before launch:** delete the sample profiles, and change
`adminWhatsApp` to your real number.

## How to see it on your computer

Double-click `index.html`, and it opens in your browser. That's it.

## How to put it online for free

- **Vercel or Netlify:** import this GitHub repo, set the root directory
  to `creatives`, leave the build settings empty, and deploy. You get a
  free web address, and every change you push updates the site.
- **A custom domain:** buy a `.com.gh` domain from a Ghanaian registrar,
  or a `.com`, then connect it in the Vercel or Netlify settings.

## Next steps (Version 2)

1. **Real photos:** put images in a `creatives/photos/` folder and show
   them in place of the `art()` drawings.
2. **A real database** (Supabase or Firebase have free plans) so creatives
   can sign up and edit their own profiles without you editing code.
3. **Reviews** from clients who actually hired the creative.
4. **Featured listings paid with Mobile Money** through Paystack or Hubtel.
5. **More fields and cities** by adding them to `FIELDS` and `AREAS` in
   `data.js`.

## Privacy

Ghana's Data Protection Act, 2012 (Act 843) covers names and phone
numbers. The join form asks creatives to agree before being listed. Only
publish people who agreed, and check with the Data Protection Commission
whether you need to register before you launch.
