# Sunday 29 November 2026: 42 stories, 13 regions

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/diablosan19/newsimage-20261129-v2/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/diablosan19/newsimage-20261129-v2/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

**THE SUNDAY GLOBE — Sunday 29 November 2026: 42 stories, 13 regions, 16 fields.**

One drawn front page summing up the world's news of **Sunday 29 November 2026**:
three big illustrated leads (Spain's snap election, the Houthi missile barrage
on Riyadh, the tanker ablaze after a mine strike east of Hormuz), ten more
drawn story scenes, 29 further stories in the day's grid, a world pin map, a
UTC timeline strip, and a printed **DATE CHECK** box that names the big
prior-day stories and excludes them.

Every headline was verified fresh against two live sources carrying a
29 November timestamp (see `research-notes.md` for the slate, the sources and
the date discipline). Stories that happened or were first reported on an
earlier day — the France recession, Black Friday's $13.1bn, the Afghanistan
school blast, the Myanmar wedding strike, the Moscow talks, the Falklands bid,
Brentford 4–0, the World Liberty crash, the Macy's parade, the
Netanyahu–Eisenkot offer, the Albania clashes, the Rubicon strike report —
appear only in the DATE CHECK box, never as 29 November news. Taiwan's and
Victoria's votes were held on Saturday 28 November; only Sunday's final counts
are today's news, and the DATE CHECK box says so.

The image is drawn from scratch (`build.mjs` renders `stories.json` to
`page.html`, `render.mjs` screenshots it with headless Chromium — inline SVG
artwork only, no photographs, no external assets, no network). `main.ts`
copies the finished `entry.png` (1024×1024, 276,026 bytes) to the output
directory and checks the gate limits before it does.

## Files

- `stories.json` — the 42-story slate: headline, one-line label, region, field, UTC time, sourcing label
- `build.mjs` — generates `page.html` (masthead, leads, scenes, grid, timeline, DATE CHECK, pin map)
- `render.mjs` — headless-Chromium screenshot of `page.html` to `entry.png`
- `research-notes.md` — every story with its two sources and first-report evidence, plus what was dropped and why
- `main.ts` — entrypoint: validates and copies `entry.png` to `MAKEFUN_OUTPUT_DIR`
- `entry.png` — the entry (JPEG bytes, 1024×1024)
