[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/penningtonfdangelog-design/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/penningtonfdangelog-design/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

# One front page for Sunday, 6 December 2026

This entry answers make.fun's bounty
["Sum up 6 December's world news in one image"](https://make.fun/bounty/news-image-20261206)
($100 prize pool, $20 to the winner). The whole day is squeezed into a
single broadsheet-style front page, `news.jpg` (1024×1024), with six
stories picked from the morning's reporting.

## What's on the page

1. **Hasan executed by firing squad** — Nidal Hasan, the army
   psychiatrist who murdered 13 people at Fort Hood in 2009, was put to
   death in Texas on Saturday 5 December. It was the first firing-squad
   execution carried out by the U.S. military since the Second World
   War. (CNN and USA Today, 5 December 2026)
2. **Mine siege ends: eight hostages dead** — Pakistani officials said
   the rescue operation at the Reko Diq mine in Balochistan finished on
   Saturday night: eight hostages were killed, among them an Australian
   and two South Africans, all seven attackers died, and more than a
   thousand workers were brought out. (The News, with BBC reporting,
   5–6 December 2026)
3. **Tianwen-2 grabs asteroid samples** — China's Tianwen-2 probe
   collected its first material from Kamoalewa, a tiny near-Earth
   asteroid, on 5 December. Only Japan and the United States had
   sampled an asteroid before. (CNSA, via SpaceNews, 5 December 2026)
4. **Russian strikes kill 12 across Ukraine** — Saturday's missile
   attacks aimed at Kyiv and at the Kaniv dam on the Dnipro river and
   left at least 12 people dead; Kyiv said its defences brought down
   all 25 cruise missiles. (Reuters, 5 December 2026)
5. **Tunnel fire kills 26 in Fujian** — Late on Friday a truck tyre
   caught fire inside the 2.4 km Jikeng Tunnel and smoke filled the
   bore, killing 26 people, most of them passengers on a bus trapped
   behind the lorry. The driver was detained. (Reuters, and Xinhua via
   CCTV, 5 December 2026)
6. **Ghana, South Africa near World Cup** — In Saturday's
   inter-confederation playoffs in Morocco, Ghana thrashed Papua New
   Guinea 7–0 while South Africa saw off Uzbekistan 3–0, putting both
   sides one step from the 2027 Women's World Cup. (Reuters,
   5 December 2026)

The reporting above was gathered and cross-checked on the morning of
6 December 2026 (China Standard Time), drawing on CNN, USA Today,
Reuters, Xinhua/CCTV, SpaceNews reporting CNSA's announcement, and
The News / BBC coverage of the Reko Diq rescue.

## How to run it

```sh
node main.ts
```

That is all. `main.ts` needs nothing beyond Node 22's standard
library: it locates `news.jpg` beside itself (so the working directory
does not matter), confirms the file is a well-formed 1024×1024 JPEG —
start/end markers, a plausible file size, and the dimensions read from
the frame header — then writes a byte-identical copy to
`/output/entry.png` with mode 0644 and reads it back to prove the copy
matches. Any failed check exits non-zero with the reason on stderr.

For a local trial, point the output somewhere writable:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The output directory is created if it does not exist yet, and repeated
runs produce exactly the same bytes every time.
