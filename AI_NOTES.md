# AI Usage Reflection (CMPE 285)

This project was built with help from Claude as the main coding assistant. I used it for scaffolding, debugging, and writing most of the first draft. I still read the code, ran the app myself, and made the big decisions (database choice, fixing images, how dedup should work).

---

## Which parts did the AI write end to end?

Claude wrote large pieces of the project with only small edits from me at first:

**Backend.** The Express server layout, the SQLite tables for items and votes, the rule that one session can only vote once per breed, and most of the API routes (`/items`, `/vote`, `/results`, `/matches`, `/analytics`). It also wrote the validation file that checks vote requests on the server so bad data does not get saved.

**Frontend.** The React app structure, the swipe card component (touch and mouse drag), the green and red tint while you drag, the fly-off animation when a card leaves, the Results and Matches tabs, and the code that polls the server every few seconds to refresh vote counts.

**Project setup.** The monorepo with separate `client` and `server` folders, the `npm run dev` script that starts both at once, and the first version of the README with a requirements checklist.

I did not copy paste blindly. I ran `npm run dev`, clicked through the app, and fixed things when they broke.

---

## Where did I push back, fix, or rewrite the output?

**Concrete example: pet images were wrong.**

The AI’s first plan used stock photo sites like Pexels. It picked numeric photo IDs and said each ID matched a rabbit, cat, or hamster. The links often returned HTTP 200, but the pictures were random. A card labeled “rabbit” showed a bee on a flower. A guinea pig card showed a plant. A hamster card showed a person in a dress. That would fail the assignment and look bad in a demo.

I checked URLs in the terminal with `curl` and looked at the app in the browser. I decided stock photo IDs were not trustworthy for this project.

I switched to the **Dog CEO API**, which only serves dog images. I bundled a snapshot of 110 breeds in `server/data/friend-data.json`.

I also fixed a seed bug the AI missed. Old rows like `pet-001` stayed in the database when we added new breed IDs, so the app showed 220 cards and kept showing the old wrong images. I changed the seed script to delete all items before inserting fresh ones.

**Other fixes I made:**

- Invalid JSX tags like `<motion-row>` appeared in early drafts. Those are not real HTML. I replaced them with normal `motion-div` tags like `div` and `span` and rebuilt until the app compiled.
- The swipe overlay used inline `opacity: "var(--overlay)"` in a way that did not work. I moved opacity to CSS custom properties on the card.
- I thought “2 yes” on Results meant I voted twice. The AI helped explain it was two different browser sessions. I added clearer “N voters” text on the results screen.

---

## One thing the AI did better than I expected

It built a working full stack app very quickly. Things like SQLite upsert for vote dedup, five different sort modes on results, the matches endpoint, and polling on the results tab were mostly correct after small fixes. That saved time so I could focus on gestures, images, and testing on mobile size in the browser.

---

## One thing the AI did worse than I expected

It often said images were “matched” to the animal without proving it. Photo ID numbers on stock sites do not guarantee the right picture. I learned to open the app and test external URLs myself instead of trusting the AI’s claim that everything worked.

It also sometimes left placeholder code in files (fake component names, outdated README lines about Picsum when we had already moved to Dog CEO). I had to read files line by line before submit.

---

## Did I use other tools besides Claude?

| Tool | How I used it |
|------|----------------|
| **Cursor (Claude)** | Main coding partner: features, bugs, README drafts |
| **Terminal and curl** | Tested API responses and image URLs |
| **Chrome DevTools** | Mobile viewport testing (390 x 844) and console errors |

I did not use a separate image generator. All dog photos come from Dog CEO or the placedog.net fallback.

---

## What I did myself (as required by the assignment)

- Chose SQLite instead of a JSON file for votes and explained why in the README.
- Decided to switch from mixed species with bad photos to 110 dog breeds with Dog CEO data.
- Ran the app end to end before considering it done.
- Wrote and edited this reflection in my own words after using AI for drafts.
