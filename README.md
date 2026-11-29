# The Sunday Ledger — 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Auttzy/news-image-20261129-va/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Auttzy/news-image-20261129-va/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A newspaper front page, drawn as a single image, summing up the world's news
of Sunday 29 November 2026.

## The image

`entry.png` is a 1024×1024 front page of a cream broadsheet called "The
Sunday Ledger", dated Sunday 29 November 2026. Thirty-six stories from
that one day share the page, across seven regions:

- **Lead** — Spain votes right: the People's Party wins 134 seats, PSOE 115,
  Vox 53; the PP+Vox+UPN bloc clears the 176 majority with 186 seats on a
  decades-high 79.5% turnout. Sánchez concedes after eight years; Feijóo
  becomes prime minister and Vox enters national government for the first
  time since Franco.
- **Lead** — Israel's unity talks collapse: after a two-hour meeting at the
  Kirya in Tel Aviv, Eisenkot rebuffs Netanyahu's rotation offer and stays
  with the bloc seeking to oust him; no further meetings are planned and
  Eisenkot's mandate to form a government expires on 6 December.
- **Lead** — A magnitude 6.7 earthquake strikes deep beneath Kamchatka at
  01:15 local, 188 km down; the shaking stays light, there is no damage and
  no tsunami threat, though residents flee into a blizzard.

The page also carries ten more illustrated stories (Antonelli's Qatar GP win,
Arsenal 2–2 Manchester City in a VAR storm, Italy's fourth straight Davis
Cup, Beijing's "reunification cannot be stopped", the Starlink row, the Sudan
drone strike, the El Niño floods disrupting Ecuador's Sunday vote, England
sealing the T20 series, Wilson sworn in as Victoria's premier, and France's
epic Nations Championship win), a numbers strip, a region bar (Europe 7,
Middle East 3, Asia 2, North America 7, South America 2, Africa 5,
Oceania 10), a world map with numbered pins, an "Also today" list of 23
further stories, and a DATE CHECK footer naming the big stories deliberately
left out because they happened on 28 November or earlier (the 100th Macy's
parade, Taiwan's elections, the LA M5.0 quake, the India Meta water-cannon
protest, Bills 13–10 Chiefs, Steelers 27–5 Broncos, and Victoria's election
itself). The late NFL games were still being played at press time, so no
scores are guessed.

## How it was made

Every story was verified against its event date in two research rounds
(press time 23:00 UTC, 29 November 2026): Reuters and AP wires, the USGS,
the FIA and ATP for sport, and the NFL scoreboard. Sunday was a strong news
day — a Spanish election decided, an Israeli unity bid collapsing, a deep
Kamchatka quake, a Grand Prix, a Davis Cup final and a full NFL slate — and
the evening refresh confirmed the final numbers: the Spanish seat counts, the
Qatar podium, the Arsenal score, the Davis Cup decider, and the Sunday NFL
finals. The front page is an original hand-drawn layout (HTML + inline SVG
artwork, rendered to PNG); no photographs are used. Note on the day's markets:
Sunday had no equity closes, so there is no market card; Friday's closes are
not presented as Sunday news.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` into the
output directory, checking first that it is a whole 1024×1024 PNG with its
IEND trailer intact, and verifying the copy byte for byte — checksum and
byte size. It resolves `entry.png` from its own location, so it works from
any working directory. Run it with:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Entry

- Competition: `news-image-20261129` — "Sum up 29 November's world news in
  one image" ($100, top 50 paid, free entry).
- Account: @seandainya; claim wallet `Bc8Lh7z4Jawt2FUWTK5kuhgic7afHspoRubxLGoQfgU4`
  (see `.makefun/owner.json`).
- Press time: 23:00 UTC, Sunday 29 November 2026.
