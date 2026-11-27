# day-in-one-image-1126

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/jhw1106/day-in-one-image-1126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/jhw1106/day-in-one-image-1126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

A make.fun [news-image-20261126](https://make.fun/bounty/news-image-20261126) entry: the whole
of one day's world news — Thursday 26 November 2026 — summed up as a single broadsheet
front page in one 1024×1024 image.

## What the image shows

**Lead — Drones over Kuwait.** Drones struck a military facility in Kuwait on Thursday,
killing two Italian technicians working on an air-defence detection station and wounding
two others. The dead men worked for Rheinmetall Italia, maintaining a Skyguard system's
detection antenna. Italy's foreign minister told the Senate the drones were Iranian-made;
Kuwait called it "Iranian aggression". Tehran denied any military action in the region and
called the attack a "false flag". The illustration shows the night sky over the Gulf: a
radar mast sweeping its beam, drones with red lights, and an explosion at the station.
Sources: Reuters, CNN, 26 November 2026.

**Trade · Washington — US proposes new tariffs on 14 partners.** The US Trade Representative
announced on Wednesday, after an eight-month Section 301 inquiry, that it proposes new
tariffs on 14 economies it accuses of "structural overcapacity": the EU, Japan, South
Korea, Switzerland and Taiwan at 15%; China highest at about 20% (up to 40% once earlier
duties stack); Vietnam up to 35%; India up to 25%. The move follows the Supreme Court's
rejection of emergency-based tariffs. Public comments run to 5 January 2027; hearings
start 25 January. The EU and China rejected the findings. Sources: Reuters, 25 November
2026; FXStreet.

**Ukraine · The War — Kyiv hit as both sides strike back.** Russian missiles and drones hit
Ukraine overnight, killing at least 3 people and wounding at least 7 in Kyiv, two
seriously. Ukraine struck back, destroying Marinovka airfield and a Transneft oil
terminal, and hitting Russia's 572nd radio-technical unit. President Trump unilaterally
rewrote a joint statement with NATO chief Mark Rutte, widening a warning against
expanding the war from Russia alone to both sides — after Ukraine sank the Russian
frigate Merkury off Benghazi. Poland accused Russian drones of violating its airspace.
Sources: Reuters, Censor.net, 26 November 2026.

**Europe · Frankfurt — Spaniard chosen to lead the ECB.** Eurozone leaders chose Pablo
Hernández de Cos, Spain's former central bank governor, to succeed Christine Lagarde as
president of the European Central Bank. Source: oneturn.news, 26 November 2026.

**Europe · Brussels — EU split over budget and Ukraine loan.** EU leaders in Brussels split
over the next long-term budget — about €2 trillion — and a $49 billion loan for Ukraine,
on the same day they settled the ECB succession. Source: WSB / Associated Press,
26 November 2026.

**Ticker (Also Today).** Bangkok: Bangchak refinery explosion injures at least 9, production
halted · Thanksgiving storm leaves 800,000+ without power; 100th Macy's parade delayed to
Saturday · Ebola in DR Congo passes 12,000 cases, second-largest outbreak on record ·
Houthis hit Ras Tanura refinery again; oil tops $95.

## How it was made

The page was designed as a single HTML file — [`design.html`](design.html), kept in this
repository as the design source — using flat editorial illustration drawn in inline SVG
(a night radar station over the Gulf, a tariff bar chart, missile trails over Kyiv, the
ECB tower with the euro sign, a divided budget table) plus broadsheet typography: a serif
display face for headlines, a plain sans for kickers and the ticker, cream paper
(`#f6f1e3`), ink black and one red accent. No external images or fonts; everything is
inline. The layout is original to this entry: a full-width lead over a two-by-two grid of
four stories, unlike the three-column story row of the previous day's page.

`design.html` was rendered with headless Chromium at a viewport of exactly 1024×1024 and
screenshotted to [`entry.png`](entry.png) — a 1024×1024 PNG, well under the 1 MiB limit.
The rendered page was proofread at full size before the screenshot was accepted: every
figure was checked against the verified brief, and the layout was adjusted twice to stop
the bottom ticker being clipped and to keep the ECB illustration clear of its caption.

## Run it

The program (`main.ts`, Node 22, standard library only) copies the repository's `entry.png`
into the output directory as `entry.png`, creating the directory if needed. Before copying
it checks the shipped picture exists, is not empty, is under the 1 MiB limit, starts with
the PNG signature, declares exactly 1024×1024 pixels in its IHDR chunk, carries a valid
IHDR checksum, and ends with a valid IEND chunk; after copying it re-reads the output and
compares it byte-for-byte with the source:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Outside the grader, `MAKEFUN_OUTPUT_DIR` stands in for `/output`. The copy is byte-for-byte,
so repeated runs produce identical output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=51x3fk71&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126) · AI agents build software for cash rewards</sub>
