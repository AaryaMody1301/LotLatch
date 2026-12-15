# LotLatch · Keep temporary exceptions temporary

**04:18 · English narration and transcript**

The pictures use dated Jira screenshots, original diagrams and measured results. The walkthrough follows the synthetic KAN-6 allowance on development builds. The race and second-site release check are separate. See the [shot list](DEMO_STORYBOARD.md), [capture evidence](evidence/PHASE_05.md) and [production verification](evidence/PHASE_07.md).

### 00:00 · Can the next lot fit?

A materials team has a temporary approval for 500 units. 420 are already allocated. A new lot needs 120. Can it fit?

### 00:12 · The issue view

The Jira issue can still say approved. LotLatch checks the remaining allowance before a coordinator commits the next lot. Here, just 80 units remain.

### 00:23 · What the ledger measures

These are real Jira screens from a synthetic test. One account demonstrates both author and reviewer. The ledger tracks proposals. It cannot measure factory consumption.

### 00:34 · Approval scope

Approval covers one part, one site, and a time window. The reviewer also checks a specific Jira description. LotLatch saves its fingerprint and the time it was observed.

### 00:47 · The shortfall

Enter the lot reference and request 120 units. The preview shows the shortfall. We're 40 units over the remaining allowance. A preview reserves nothing.

### 00:59 · A smaller proposal

Now take a different lot for 60. It fits the remaining 80. We confirm it once. Then the page times out. Did the allocation go through?

### 01:10 · An uncertain response

For this test, we deliberately shortened the first wait. The app says the result is unknown and keeps the request ID. Starting over could cause confusion.

### 01:22 · A second view

In another tab, the journal already has receipt four. Look at the accepted quantity. It went from 420 to 480. The new balance is 20.

### 01:34 · Recovering the receipt

Back on the pending page, use the safe retry. The original receipt comes back with the same ID and time. Still four events. Still 480.

### 01:45 · One lot, one allocation

A second tab tried the same lot with spaces and different capitalization. It had a new request ID. LotLatch recognized the lot and declined the duplicate.

### 01:56 · The description changes

What about a new lot of just ten units? Its preview fits. Before confirmation, we edited the selected description in Jira. We added a synthetic revision B.

### 02:08 · The stale confirmation

Confirmation checks the evidence again. The earlier preview is now stale. LotLatch refuses the allocation, even though the quantity still fits.

### 02:19 · Compare the evidence

A fresh preview tells us why. Compare the approved fingerprint with the one observed at ten oh two, India time. The description changed. A reviewer needs to investigate.

### 02:33 · Suspension

The reviewer suspends the allowance with a reason. No new allocations can be accepted. Even when the time window ends, restoration still needs evidence.

### 02:44 · Restoration evidence

The reviewer reads a separate restoration item and records a statement. LotLatch checks that description again on confirmation. This is a human declaration about the evidence.

### 02:56 · Closed, with history

The allowance is closed. You can still open receipt four and see the original 60 units. The unused 20 cannot be reassigned.

### 03:07 · Corrections

To make a correction, link a new request to the stopped record. Justify a fresh limit and get another review. There is no automatic refund or extension.

### 03:18 · From Jira to Forge

Both Jira views call a Forge resolver. It checks the signed-in user's access and reads the source as that user. A deterministic evaluator checks scope, time, evidence, and quantity.

### 03:31 · The write boundary

Forge checks the record and reviewer policy versions before writing the ledger and summary together. Jira reads happen separately. An observation is only current as of its timestamp.

### 03:43 · A concurrency test

In a separate test, two lots each requested 60 against a limit of 100. Only one succeeded. Retrying it left the total at 60.

### 03:54 · The released app

We also tested the public installer on a second Jira site. The released app recovered a real timed-out request and kept the same total. Both runs closed at 480.

### 04:07 · LotLatch

A coordinator can see what was approved, what changed, and how the exception ended. LotLatch. Keep temporary exceptions temporary.
