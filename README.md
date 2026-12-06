[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/penningtonfdangelog-design/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/penningtonfdangelog-design/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

# Sum up 6 December's world news in one image

One newspaper front page summing up Sunday 6 December 2026 in six
stories, built for [make.fun's "Sum up 6 December's world news in one
image" bounty](https://make.fun/bounty/news-image-20261206)
($100 total prize, $20 for 1st place).

## The six stories

| Story | What happened |
| --- | --- |
| Hasan executed by firing squad | Nidal Hasan, who killed 13 people at Fort Hood in 2009, was executed in Texas on Saturday 5 December — the first U.S. military firing-squad execution since World War II (CNN, USA Today, 5 December 2026) |
| Mine siege ends: eight hostages dead | Pakistan said the Reko Diq rescue in Balochistan ended on Saturday night with eight hostages killed, including an Australian and two South Africans, all seven attackers dead and over 1,000 workers evacuated (The News, BBC reporting, 5–6 December 2026) |
| Tianwen-2 grabs asteroid samples | China's Tianwen-2 collected its first samples from the tiny near-Earth asteroid Kamoalewa on 5 December, making China the third country to sample an asteroid after Japan and the United States (CNSA via SpaceNews, 5 December 2026) |
| Russian strikes kill 12 across Ukraine | Missiles targeted Kyiv and the Kaniv dam on the Dnipro as attacks killed at least 12 people on Saturday; Ukraine said all 25 cruise missiles were shot down (Reuters, 5 December 2026) |
| Tunnel fire kills 26 in Fujian | A truck tyre fire filled the 2.4 km Jikeng Tunnel with smoke late on Friday, killing 26 people, most of them on a bus behind the lorry; the driver was detained (Reuters and Xinhua via CCTV, 5 December 2026) |
| Ghana, South Africa near World Cup | Ghana beat Papua New Guinea 7–0 and South Africa beat Uzbekistan 3–0 in the inter-confederation playoffs in Morocco on Saturday, moving a step closer to the 2027 Women's World Cup (Reuters, 5 December 2026) |

Sources checked on the morning of 6 December 2026 (CST): CNN,
USA Today, Reuters, Xinhua/CCTV, SpaceNews reporting CNSA, and
The News / BBC reporting on the Reko Diq operation.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) validates `news.jpg`
(1024×1024 JPEG, about 282 KB: SOI/EOI markers, size and dimensions)
and copies it to `/output/entry.png`, byte for byte, mode 0644. Set
`MAKEFUN_OUTPUT_DIR` to write elsewhere for a local test:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice produces byte-identical output.
