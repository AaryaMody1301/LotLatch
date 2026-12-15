# Phase 08 · Review export and submission materials

**BLOCKED · 15 December 2026 IST.** The local review cut and public-requirement draft are ready. The entrant confirmed public video access. Review of the published footage and the authenticated entry form remains open. No Devpost submission.

## Source and rule checks

- Fetched main. [PR #9](https://github.com/AaryaMody1301/LotLatch/pull/9) had merged at [2e52ebf](https://github.com/AaryaMody1301/LotLatch/commit/2e52ebf2c73e02f6339ce9ccb9a74c1cb9757dba) and [Validate 49283150696](https://github.com/AaryaMody1301/LotLatch/actions/runs/49283150696) succeeded. Started `phase/08-submission-assets` there. `git diff --exit-code e28b3dc origin/main -- ':!*.md'` found no non-documentation differences from the deployed commit.
- Reviewed [production 2.0.0](PHASE_07.md), source `e28b3dc6b617ce0abce5583a63004624fb9c68ae`. Read-only `forge version list -e production --json`, `forge deploy list --json` and `forge install list --json` through the protected launcher still show the same successful major 2 deployment at 05:52:49.573 UTC on 14 December, three scopes, and the LJT installation on 2 (Latest), Up-to-date. No new deployment, installation, record or Jira write.
- An unauthenticated HTTPS GET of the [published guide](https://github.com/AaryaMody1301/LotLatch/blob/2e52ebf2c73e02f6339ce9ccb9a74c1cb9757dba/docs/JUDGE_INSTALLATION_GUIDE.md) returned 200. The rendered href matched all 1,444 characters of the stored Jira link. That link returned 200 at the same URL with the Developer console HTML shell. This checks transport and link integrity only. The interactive installer and fresh-site proof are dated 14 December. No new signed-in confirmation on 15 December.
- Read the [rules](https://codegeist2026.devpost.com/rules), [overview](https://codegeist2026.devpost.com/), [dates](https://codegeist2026.devpost.com/details/dates) and [organizer video guidance](https://codegeist2026.devpost.com/updates/47934-lights-camera-context-tips-for-your-demo-video) over HTTPS. The rules call for functioning app footage and a public YouTube URL on the form. Aim under five minutes. The judges need the installation link and all setup instructions. Include features, Forge implementation, category and applicable bonus material. Use English and permitted original or licensed assets. No bonus selected. Submission closes 23 December at 01:30 IST. No new account or billing action.

## Review export

| Property | Verified value |
|---|---|
| File | `media/lotlatch-demo.mp4` · 19,794,041 bytes · kept outside Git |
| SHA-256 | `f3687ba8ad38e38c480924fb46026e98d749a6fbde633bbf9eb624923f8e6266` |
| Video | 258.000 s · 1920 × 1080 · 25 fps · 6,450 frames · H.264 yuv420p |
| Audio | AAC stereo · 48 kHz · 258.000 s · −16.2 LUFS integrated · −4.8 dBFS true peak |
| Accessibility | English voice, visible captions, [65 timed cues](../../media/lotlatch-demo.en.srt) and [transcript](../DEMO_SCRIPT.md) |
| Visual materials | [Cover, thumbnail, four gallery crops and credits](../../media/README.md) · [storyboard](../DEMO_STORYBOARD.md) |
| Form content | [Project story, technical explanation, judge instructions and proposed YouTube metadata](../SUBMISSION_DRAFT.md) |

## Verification performed

1. Matched SHA-256 for all 14 Phase 05 screenshots against the [capture index](phase05-live-2026-12-12.json). Used actual stills from the deployed native Jira experience. The KAN-7 edit is documented by its before/after decisions and a change note. The race and production outcomes are summaries of [Phase 06](PHASE_06.md) and [Phase 07](PHASE_07.md). No mocked UI, simulated clicks or newly filmed interaction.
2. Built 22 timed scenes with original graphics, dated captures and a local Kokoro voice. Used FFmpeg 7.1.5 with libx264 and AAC, then `ffprobe -show_entries format=duration,size:stream=width,height,codec_name,bit_rate,nb_frames,r_frame_rate,sample_rate,channels,duration,pix_fmt -of json` and `ffmpeg -v error -xerror -i media/lotlatch-demo.mp4 -f null -`. Full decode passed. The MP4 and captions are separate files. The MP4 also has visible captions.
3. Inspected the opening, closing and principal transitions using 22 decoded frames from 0 through 257.88 seconds plus individual layout previews. Corrected spacing above the fingerprint comparison and balanced the SRT lines. Verified the 65 cues are in order, nonoverlapping, within the export and match the script. All cues had audio. Used local Whisper transcription to check the narration mix and FFmpeg EBU R128 to measure the final track. No listening-panel or device-playback claim.
4. Checked published references in the draft, checklist, judge guide, credits, script, storyboard and report. The 25 distinct HTTPS destinations returned 200. Checked local file targets separately. A status code alone cannot establish authenticated access.
5. The additional production expense was ₹0. Editing and speech synthesis ran locally. No music, paid API, hosting purchase or new app dependency. The [January Forge billing watch](../COST_BUDGET.md#phase-07-continuity-check) remains open.

## Devpost fields supplied by the entrant · 15 December 2026

The entrant provided the General info, Project Story and Project Media prompts. The [draft](../SUBMISSION_DRAFT.md) includes an eight-character name, elevator pitch, Markdown story, ten tags under 64 characters each, judge guide, repository and YouTube URL. The form requires Public YouTube visibility and limits review to the first five minutes.

The [gallery](../../media/README.md#devpost-gallery) uses the existing 1170 × 780 cover and four 1350 × 900 presentation pages with the original synthetic Jira screenshots. Checked all five visually, including the receipt total, source warning and restoration statement. Each PNG is below 300 KB. Devpost allows 15 images up to 5 MB each and recommends 3:2. The entrant supplied form text only. No signed-in changes were made.

The entrant also supplied the date, installation, technology, category, bonus, feedback, AI tools and survey prompts. The [changelog](../../CHANGELOG.md) records research on 2 December and development on 3 December. The draft copies the 1,444-character public sharing URL from the judge guide. The local and public guides matched on that URL, the embedded app ID matched the manifest and the installer returned HTTP 200 at the same address. This was an HTTP check only. The fresh-install walkthrough remains dated 14 December. The feedback uses the [storage error and recovery](PHASE_03.md) and [concurrency test](PHASE_06.md). Personal ratings remain for the entrant.

## Public demo · 15 December 2026

The entrant supplied [the YouTube demo](https://youtu.be/yOBwCyJAjyk) and confirmed that YouTube Studio shows **Public** and that the video played in an incognito window without signing in. These are two separate checks because an unlisted link can also play signed out.

The cloud browser failed to initialize. Direct requests returned HTTP 403 from the network proxy during CONNECT, before a YouTube player response. The access confirmation comes from the entrant. The duration, checksum and content review above apply only to the local file. No duplicate upload was made.

## Unresolved gates

- **Published cut.** Check the uploaded file for functioning Jira footage, duration, captions and privacy. If it is the unchanged local preview, use the [short production recording plan](../DEMO_STORYBOARD.md#production-recording-pickup) and recheck the revised export and its public URL.
- **Form.** Compare the drafted fields with the signed-in Devpost form and prepare any additional required answers without submitting. Personal eligibility, permissions and declarations remain with the entrant.

The next phase remains unstarted.
