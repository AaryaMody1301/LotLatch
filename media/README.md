# LotLatch · Demo assets

The local review export is `media/lotlatch-demo.mp4` (04:18). The MP4 is delivered with the review package and excluded from Git. The entrant confirmed public, signed-out playback of the [YouTube demo](https://youtu.be/yOBwCyJAjyk). The measurements here apply to the local cut. See the [transcript](../docs/DEMO_SCRIPT.md), [storyboard and recording instructions](../docs/DEMO_STORYBOARD.md), [submission copy](../docs/SUBMISSION_DRAFT.md) and [verification record](../docs/evidence/PHASE_08.md).

- [English SRT](lotlatch-demo.en.srt) has 65 cues. The export includes visible captions. Avoid displaying both layers simultaneously when checking playback.
- [Project cover](lotlatch-cover.png) is 1170 × 780. [Video thumbnail](lotlatch-thumbnail.png) is 1280 × 720.
- The local cut uses dated still images of installed Jira pages, original explanatory graphics and narrated test results. It does not include a moving browser capture. Recheck screen content, captions, measurements and hashes after adding footage.

## Devpost gallery

Upload the [cover](lotlatch-cover.png) followed by the four pages below. Each page presents the corresponding Jira capture from the gallery with an explanatory heading. All five PNGs are 3:2 and below 300 KB each.

1. [40 units short](devpost/01-shortfall.png)
2. [The original receipt after a timeout](devpost/02-recovery.png)
3. [Review required after a source edit](devpost/03-source-change.png)
4. [Human confirmation of restoration](devpost/04-restoration.png)

## Gallery captions

| Image | Description |
|---|---|
| [01 · Shortfall](gallery/01-shortfall.png) | The Jira preview refuses 120 with 80 available. The proposal is 40 units short. |
| [02 · Recovered receipt](gallery/02-recovery.png) | The original 60-unit receipt returns after a timeout. The total stays at 480. |
| [03 · Description changed](gallery/03-source-change.png) | A ten-unit lot fits the quantity limit, but the current and approved description fingerprints differ. |
| [04 · Restoration](gallery/04-restoration.png) | The reviewer checks the synthetic evidence item and confirms the statement before closure. |

## Sources and attribution

- Original LotLatch graphics, script, arithmetic and editing for this entry, prepared with AI assistance. One developer used one account in both synthetic roles. Original app code is under the [MIT license](../LICENSE). See [third-party terms](../THIRD_PARTY_NOTICES.md).
- Jira UI captures from the author's synthetic test installation. The [11 December issue view](../docs/evidence/phase04-screenshots/issue-context.jpg) and [12 December screenshot index](../docs/evidence/phase05-live-2026-12-12.json) identify the source material. The gallery uses cropped regions from `shortfall.jpg`, `replay.jpg`, `decision.jpg` and `confirm-close.jpg` respectively. No account login, unrelated work items or browser address bar are shown. Jira and Forge are Atlassian products. Confirm rights under applicable terms before publishing.
- Separate quantitative sources are the [13 December concurrency results](../docs/evidence/phase06-live-2026-12-13.json) and [14 December production installation](../docs/evidence/PHASE_07.md). Test summaries are labeled. The development deadline experiment used a 300 ms wait. Production used the ordinary 25 s wait.
- Voice generated offline with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0 weights), `af_heart` and [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx). No cloned speaker, music, stock video or paid service.
- Typography uses [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) and [IBM Plex Mono](https://github.com/google/fonts/tree/main/ofl/ibmplexmono), SIL Open Font License. The package contains rendered typography only. No font files, voice weights or tool binaries are distributed.
