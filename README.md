# Shelter Pals: Swipe to Vote

Mobile web app where you swipe through dog breeds and vote **Adopt** (yes) or **Pass** (no). Swipe right or tap the heart for yes. Swipe left or tap the X for no. Pull down on the card area or open the **Results** tab to see how everyone voted.

## Theme

**Shelter Pals** asks one simple question: would you adopt this dog breed?

Each card shows:

- A real dog photo
- The breed name
- A short description and fun fact

There are **110 different breeds**. Each has its own id, so nothing repeats in the deck.

**Where images come from**

- Main source: [Dog CEO API](https://dog.ceo/dog-api/)
- Seed file: `server/data/friend-data.json` (110 breeds)
- Backup if a link breaks: [placedog.net](https://placedog.net/)

## Stack

| Layer | Choice |
|-------|--------|
| Frontend | React 19 + Vite, custom swipe (touch and mouse) |
| Backend | Node.js + Express |
| Database | SQLite via `better-sqlite3` (`server/data/votes.db`) |
| Session | Random UUID in `localStorage` (votes stay on the server) |

### Why SQLite?

SQLite is a single file on disk. It supports transactions and a unique rule so one user cannot vote twice on the same breed. SQL makes it easy to count yes and no votes for the results page. No separate database server is needed for a local demo.

### How vote dedup works

When you vote, the server runs `INSERT ... ON CONFLICT DO UPDATE` on `(item_id, session_id)`. Each browser session gets one vote per breed. If you change your mind, it updates your old vote instead of adding a second one.

If Results shows **2 voters**, that means two different people or browsers voted, not one person voting twice. Before a demo, run `npm run seed:fresh` to clear old test votes.

## Install and run

**You need:** Node.js 18+, npm, and internet (to load dog photos).

```bash
cd your-project-folder
npm install
cd server && npm install && cd ../client && npm install && cd ..
npm run seed
npm run dev
```

Then open **http://localhost:5173** in your browser.

- Vite runs the frontend and sends `/api` calls to the backend on port 3001.
- To reset breeds and clear all votes: `npm run seed:fresh`
- To run without Vite: `npm run build` then `npm start` and open **http://localhost:3001**

## Requirements completed

### Core (Section 3.1)

| # | Requirement | Done? |
|---|-------------|-------|
| 1 | Theme in README | Yes. Dog breed adoption. |
| 2 | 100+ items with image, label, description | Yes. 110 breeds. |
| 3 | Swipe UI with yes/no, tilt, color, smooth next card | Yes. |
| 4 | Results view with sort or filter | Yes. Tab + pull down. Five sorts and five filters. |
| 5 | Votes saved on server | Yes. SQLite. |
| 6 | End of deck message | Yes. |

**Sort options:** most loved, most hated, most divisive, most voted, most skipped

**Filter options:** all breeds, has community votes, no votes yet, you said adopt, you passed

### Stretch (Section 3.2)

| # | Feature | Done? |
|---|---------|-------|
| 7 | Session id so votes survive reload | Yes |
| 8 | Undo last swipe | Yes |
| 9 | Matches view | Yes |
| 10 | Live updating counts (polling ok) | Yes. Every 4 seconds on Results and Matches |
| 11 | Admin or seed without code changes | Yes. `npm run seed` and `POST /api/admin/items` |
| 12 | Basic analytics | Yes |

## API endpoints

| Method | Path | What it does |
|--------|------|----------------|
| GET | `/api/items` | List all breeds |
| POST | `/api/vote` | Save a vote. Body: `itemId`, `choice`, `sessionId`, optional `decisionMs` |
| DELETE | `/api/vote` | Undo. Body: `itemId`, `sessionId` |
| GET | `/api/results` | Vote totals per breed. Query: `sort`, `filter`, `sessionId` |
| GET | `/api/votes/me` | Your votes for this session |
| GET | `/api/matches` | Breeds you liked where the crowd agrees |
| GET | `/api/analytics` | Total swipes, sessions, average decision time |
| POST | `/api/admin/items` | Add a breed (needs admin key) |

## Architecture (short)

The browser creates a session id and stores it in `localStorage`. Every vote goes to Express, which writes to SQLite. The swipe screen keeps a local list of what you already voted on so the deck feels fast. The server is the source of truth for results, undo, and totals across users.

## Known issues

| Issue | Notes |
|-------|--------|
| Pull down vs swipe | A very diagonal drag might open Results. The Results tab always works. |
| Dog CEO links | Rare broken image. App falls back to placedog.net. |
| `better-sqlite3` | Native module. `npm install` must work on your machine. |
| No admin page | You add breeds via API or the seed script, not a UI screen. |

## AI usage

See [AI_NOTES.md](./AI_NOTES.md) for the required write up on how AI was used in this project.

## Academic integrity

This is my CMPE 285 final project. Dog photos come from the [Dog CEO API](https://dog.ceo/dog-api/).
