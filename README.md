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

`/` is today's set and counts toward the streak. `/?day=2026-12-28` is an earlier day. `/?set=1`, `/?set=2` and so on open any set for practice, which is the easy way to review one; apart from shuffle, the game never links to a set that has not come up yet. `/?shuffle=1` deals a random set.

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`, which tests, builds a static site into `out/` and publishes it to GitHub Pages. The site is public even if the repo is private.

## Search and link previews

`app/layout.tsx` holds the title, description and social text, and `app/opengraph-image.png` is the preview image. Every link shows the same preview, because a static page cannot vary with the query string. `components/Welcome.tsx` is the text in the page before the game loads. My stats, past days, the Quagga collection and outfits ask not to be indexed. If the site moves, change `lib/site.ts`.

## Analytics

[GoatCounter](https://www.goatcounter.com) counts page views, visitors and their countries, without cookies. The dashboard is at <https://hoofbeats.goatcounter.com>. Only the deployed site is counted: `.github/workflows/pages.yml` sets the site code in `NEXT_PUBLIC_GOATCOUNTER_CODE`, and without it the script is not loaded.

`components/Analytics.tsx` sends the page's path, the site the visitor came from and the screen width. It leaves out the query string, so challenge scores are not sent. Answers and game scores are not sent either. To leave out your own visits, open the live site once with `#toggle-goatcounter` at the end of the address.

## How it works

- `content/set-*.ts`: the prompts and answers. Days cycle through the sets, changing at midnight US Eastern.
- `lib/catalog.ts`: which set belongs to which day. The answer lists are large, so the game loads only the set being played.
- `lib/shuffle.ts`: which sets shuffle can deal. Unplayed past days come first, then unplayed sets at least 15 days away, then repeats. Today's set and the next 14 days are never offered. A shuffle game does not count toward the streak, and its set can still come up later as a daily.
- `lib/match.ts`: answer checking. Exact names and aliases score. Near misses only produce a "Did you mean…?", and opposites such as hypo/hyper are never suggested for each other. Word order and plurals do not matter.
- `components/Game.tsx`: rounds and timer. Everything runs in the browser, including answer checks; progress and streaks stay there too.
- `lib/progress.ts`: saved games. Stats, stickers, outfits and past days all read from its log.
- `lib/sound.ts`: sound effects, made in the browser with no audio files. Off until the player turns them on.
- `lib/challenge.ts`: challenge links. The link carries only a score, the day and which set was played.
- `components/sprites.ts`: all the pixel art, drawn as text grids. `Mascot.tsx` animates the zebra and `Pixel.tsx` turns grids into inline SVG.

## Editing answers

One line per answer or trap:

```
tier | Name | alias; alias | why it is in that tier
x    | Name | alias; alias | why it is wrong
```

Tiers: `h` Horse 10, `p` Painted Horse 15, `m` Mule 30, `z` Zebra 60, `o` Okapi 85, `q` Quagga 100. Each prompt needs at least one of every tier and exactly one Quagga with a fact. `npm test` checks this and catches a spelling that belongs to two answers.

To add a set, create the next `content/set-N.ts`, check it with `npm run check-set -- N`, give each prompt a topic in `lib/topics.ts`, then run:

```sh
npm run catalog
```

Run it after editing a prompt or a Quagga too. It rebuilds `content/index.json` and `content/gems.json`, and `npm test` fails if they are out of date. The full process, from choosing topics to a blind review, is in `.claude/skills/new-set/SKILL.md`. In Claude Code, `/new-set` runs it. Ideas for more sets are in `backlog.md` beside it.

Adding a set changes which set falls on later days, so publish new ones before the current sets start to repeat.

## References

Each prompt can show a **References** list on the results page. Writers keep notes in `content/notes/set-1.md`, `set-2.md` and so on:

```
## horse-colic
- https://example.com/page : what it supported
- General knowledge: everything else
```

Then rebuild `content/sources.ts`, which should not be edited by hand:

```sh
npm run sources -- content/notes
```

It replaces the whole file, so the folder must hold the notes for **every** set. It keeps only links to pages that were opened, and leaves out bullets marked as search results, unread pages or general knowledge. It then prints pages named without a link, links it left out, links that need a title in `scripts/source-titles.json`, and prompts with no references. Read that report and skim the changes before committing.

## Playtesting

The results page has **Copy playtest notes**, which lists each player's answers and rejected guesses. Nothing is sent automatically. Use the rejected guesses to find missing answers.

Players can also tap **This should count** beside a rejected guess to share it, copy it or open a filled-in GitHub issue. Issues are public.

## Left out on purpose

No accounts, database or leaderboard. Scores are kept on the device. The answer lists ship with the page, so a determined player can read them. Move answer checks to a server before adding a leaderboard.
