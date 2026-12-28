# Public Academy Motion Study v1
Scope: first-class, opt-in instructional motion in the existing bilingual academy. No new site, data service, database, broker, signal, price prediction, or progress-storage mutation. The existing lesson tabs, historical archive, Replay CSV import, quiz/pretest/mastery and export remain unchanged. Concept previews in locked chapter overviews do not unlock quizzes. CardDev is pedagogical inspiration only; no external design/code/asset copied.

## 12-chapter coverage (36 distinct lesson-specific cards)
1. Auction/price discovery: closed-bar reveal and quote-count distribution.
2. Candles: OHLC, wicks vs close, sequence and context.
3. Structure: swing known only after two right-hand closed bars, then observed close crossing. **Exact example**: 2026-04-01 00:19Z historical high 4712.76; known only after 00:21Z close, observed close 4714.58 at 00:25Z. No standalone BOS/CHoCH/MSS classification or strategy inference.
4. Liquidity: confirmed observed level and historical wick-cross/close-return; stops/order intent UNKNOWN.
5. Displacement/FVG: real closed bars and observed three-bar geometric gap; Order Block is conceptual because actual orders are absent.
6. VWAP/AVWAP: HLC3 weighted by actual quote count (proxy only), preselected seventh-bar anchor, causal revealed data.
7. Price activity: actual counts binned at $0.50/$1.00, POC tie rule low bin, contiguous 70% area with deterministic adjacent expansion, local quote HVN/LVN-like nodes (may be UNKNOWN). POI is researcher-defined, not a signal. Not executed-volume profile.
8. Order flow: actual quote count and last closed-minute bid/ask spread; executed Delta/CVD/absorption are conceptual evidence requirements only, UNKNOWN for this source.
9. ORB: named 15-minute window starting 08:00 London, first known after 15 closed bars. Not centralized OTC opening or trade advice.
10. Research: conceptual research/unknown/reproducibility steps and real causal chronology example.
11. Risk: conceptual R/expectancy, costs and walk-forward steps, no invented ledger or returns. Existing risk lab is retained.
12. Journal: observation vs hypothesis, separate instruments (Mazaneh source UNKNOWN), review/version stages.

The central typed manifest explicitly maps all 36 lessons. The motion component is lazy-loaded on request, and each card starts manually at the first state. Play/pause, previous/next, reset and accessible range control. Reduced motion disables automated playback and CSS transitions; manual teaching remains. Browser visibility or tab navigation stops/unmounts the playback; no storage writes through motion. No future price/level in the rendered chart, scale, event label or causal averages before corresponding closed bar is revealed. Full historical source data remain inspectable as public static source; the visual teaching sequence does not imply protection/security of hidden future values.

## Exact historical data source
Carlos Silva (2026) XAU/USD Tick Data, CC BY 4.0, pinned commit d14fc64dc3b0452732e60662d94b500a6bb3d534; prior published historical Academy asset data source. Exact source parquet SHA256 6bfe6e2d128220386f6c4b118a843af410dcdfa1e6b30aa8c58146c87a52b1b4, 832,670 raw quotes, 2,577 closed aggregated bars. First and terminal observed minutes omitted; no data gaps filled. Exact derived CSV SHA256 bef695963f3008902de1f54703c1bc331cf2c990f66cb3b7d44bc547f6f4a0d7. Five 36-row contiguous windows (180 window rows, overlapping not independent), subset reproduced from raw source and matched earlier CSV to 1e-8 tolerance. UTC bar close. Source is XAUUSD OTC quote midpoint, quote count is not actual executed volume. Derivation script only uses supplied exact pinned source, no download/network. No new private data published.

## Tests and gate
Actual Atlas UX and delivery skills read; Ashegh Flow 5.38.11 local data and structure toolkit ran (OBSERVATION_ONLY); see motion-skill-receipt.json. Motion data receipt records provenance and event derivation; pure numerical/causal tests validate all motion lessons, 72 quote profiles, weighted averages and opening-window lock. Browser tests use synthetic local-only progress and no user account, test all 36 lesson previews for Persian/English at mobile+desktop, five responsive widths, actual unlocked lesson, chart causal labels, Play/Pause/Step/Reset, reduced motion and unchanged storage. Existing paired, bilingual and portfolio gates run unchanged. Prior hashed assets retained for stale clients; loader query version adjusted; no new motion chunk loaded on initial dashboard. Field performance not measured. Draft until exact pre-merge CI and root review. 
