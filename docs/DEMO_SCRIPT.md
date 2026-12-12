# LotLatch · Keep temporary exceptions temporary

**4 minutes 15 seconds · Native Jira walkthrough.** The [12 December development journey](evidence/PHASE_05.md) is complete. This is a recording script. No video has been published. Use English narration and captions, readable native controls and only synthetic data. Keep credentials, email addresses and unrelated tabs out of frame.

## 0:00–0:25 · The allowance

Show the [Jira issue context](evidence/phase04-screenshots/issue-context.jpg) and switch to the native project page. Label the fixture synthetic and identify any dated stills.

> A temporary exception has a limit and an end date. How does the next person know what is still available? LotLatch records an approved allowance in Jira. The reviewer has authorized 500 units for this part at this site. An earlier lot already has 420, so 80 remain.

## 0:25–0:50 · What was reviewed

Show the authorized approval receipt, part, site, IST window, UTC detail and selected description observation for KAN-7.

> A reviewer checks the scope, time window and source description. LotLatch records which version of that description the reviewer saw, with a timestamp. A human supplies the revision label. In this demonstration one account performs both the author and reviewer steps.

## 0:50–1:15 · Forty short

Show the [120-unit proposal](evidence/phase05-screenshots/shortfall.jpg). Pause on the remaining allowance and the reason. A denied preview creates no journal event.

> The next proposed lot needs 120 units. Only 80 remain. The preview shows the 40-unit shortfall. It reserves nothing, so the accepted total stays at 420. LotLatch manages proposed allocations. It cannot measure physical consumption or operate a production line.

## 1:15–1:55 · Did that request go through?

Label the [pending result](evidence/phase05-screenshots/pending.jpg) as a real development request with a controlled first wait. Show the [independent read](evidence/phase05-screenshots/before-retry.jpg), then the [replayed receipt](evidence/phase05-screenshots/replay.jpg) and [competing confirmation](evidence/phase05-screenshots/duplicate.jpg). Highlight the last six characters of each request ID.

> A different lot needs 60 units. For this test we shortened the browser's first wait. The page timed out before it could confirm the result. In another tab we can see that Jira's app already recorded the allocation. The total is 480. Retrying the same request returns the original receipt. The timestamp and identifier match. A second request with a different identifier and the same normalized lot is refused. Twenty units remain.

## 1:55–2:30 · Ten units fit, but the source changed

Show the [initial preview](evidence/phase05-screenshots/before-edit.jpg), the synthetic Jira description edit, the [confirmation refusal](evidence/phase05-screenshots/stale-confirmation.jpg) and the [fresh comparison](evidence/phase05-screenshots/decision.jpg). Keep both hashes, time and reason visible.

> Another lot needs only 10 units. Its preview fits. Before confirmation, the selected Jira description changes. LotLatch reads the source again and refuses the allocation. Even a fresh 10-unit proposal needs review. The quantity fits, but the fingerprint now differs from the one approved. The observation time matters because a Jira read and a Forge commit are separate operations.

## 2:30–3:05 · How it ends

Show [suspension](evidence/phase05-screenshots/suspend.jpg), the readable synthetic restoration record KAN-9, [explicit confirmation](evidence/phase05-screenshots/confirm-close.jpg) and [the closure receipt](evidence/phase05-screenshots/closure.jpg).

> The reviewer suspends this allowance. Expiry alone cannot tell us that restoration happened. The reviewer reads a separate Jira item and records a statement. LotLatch checks the description again before it closes the record. The statement remains a human declaration. Closing preserves the accepted total and the original evidence.

## 3:05–3:40 · Review and access

Show [receipt 4 after closure](evidence/phase05-screenshots/history.jpg), the [linked draft](evidence/phase05-screenshots/successor.jpg) and the separate [UNKNOWN example](evidence/phase05-screenshots/unknown.jpg).

> The old receipt still shows the original 60 units. It gives no permission for another allocation. A correction needs a linked request with a fresh limit, a reason and another review. Nothing transfers automatically. On this other record the selected description is missing. The authorized reviewer sees only protective actions. The source, quantities and history stay hidden.

## 3:40–4:15 · Why the ledger matters

Identify the [10 December race](evidence/PHASE_03.md) as a separate, dated development test. Use its real evidence or omit that claim. Return to the current closed state.

> What if two people request the same remaining allowance? In a separate development test, two different lots each requested 60 against a limit of 100. Only one succeeded. Forge checks the record and policy versions when it writes the ledger and its summary. The team can return to Jira and see what was authorized, what changed and how the exception ended. LotLatch. Keep temporary exceptions temporary.

## Recording constraints

The installed KAN-6 allowance `14f0195b` is now **CLOSED at 480/500**. The full ID and timestamps are in the [evidence index](evidence/phase05-live-2026-12-12.json). The development 2.2.0 timeout experiment ended before 2.3.0. Label historical material with its date and build. Do not present stills as a new live run or a physical outage. For fresh footage, budget a distinct approved synthetic record with its own accepted 420 event and fresh UUIDs. Never reset a ledger. Ten total deviations and ten project policies are independent installation limits. Closed records retain their slots.

Before publication, verify the submitted release and access route, remove private information, time the export, check captions and verify public playback. No agent or bonus scene. [Competition](https://codegeist2026.devpost.com/) · [Rules](https://codegeist2026.devpost.com/rules) · [Forge transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/).
