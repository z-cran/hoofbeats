# Hoofbeats

A daily category game for veterinary professionals and students. Seven prompts, 45 seconds each. Any correct answer scores, and rarer answers score more: common ones are horses, rare ones are zebras.

> **Prototype.** The answers and tiers are drafts and have not been reviewed by a veterinarian.

## Run it

Needs Node 22.18 or later.

```sh
npm install
npm run dev        # http://localhost:3000
npm test           # matching rules and content checks
npm run typecheck
npm run build
```

`/` is today's set and counts toward the streak. `/?set=1` and `/?set=2` are practice and can be replayed.

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`, which tests, builds a static site into `out/` and publishes it to GitHub Pages. The site is public even if the repo is private.

## How it works

- `content/set-*.ts`: the prompts and answers. Days cycle through the sets, changing at midnight US Eastern.
- `lib/match.ts`: answer checking. Exact names and aliases score. Near misses only produce a "Did you mean…?", and opposites such as hypo/hyper are never suggested for each other. Word order and plurals do not matter.
- `components/Game.tsx`: rounds and timer. Everything runs in the browser, including answer checks; progress and streaks stay there too.
- `components/sprites.ts`: all the pixel art, drawn as text grids. `Mascot.tsx` animates the zebra and `Pixel.tsx` turns grids into inline SVG.

## Editing answers

One line per answer or trap:

```
tier | Name | alias; alias | why it is in that tier
x    | Name | alias; alias | why it is wrong
```

Tiers: `h` Horse 10, `p` Painted Horse 15, `m` Mule 30, `z` Zebra 60, `o` Okapi 85, `q` Quagga 100. Each prompt needs at least one of every tier and exactly one Quagga with a fact. `npm test` checks this and catches a spelling that belongs to two answers.

To add a day, create `content/set-3.ts` and add it to `SETS` in `lib/game.ts`.

## Playtesting

The results page has **Copy playtest notes**, which lists each player's answers and rejected guesses. Nothing is sent automatically. Use the rejected guesses to find missing answers.

## Left out on purpose

No accounts, database, leaderboard or analytics. Scores are kept on the device. The answer lists ship with the page, so a determined player can read them. Move answer checks to a server before adding a leaderboard.
