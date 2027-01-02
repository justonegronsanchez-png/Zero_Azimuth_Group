[Zerø Azimuth Group](../../README.md) / Professional learning

<img align="right" src="../../assets/pmp-companion.png" width="116" alt="">

# PMP Companion

**Justo Negron Sanchez, PMP** · Project lead · January 2, 2027

[One-page project brief (PDF)](PMP_Companion_Project_Case_Study.pdf) · [Test results](#test-results) · [Next decision](#next-decision)

## What should a learner do next?

PMP Companion is an Android study app for people preparing for the Project Management Professional exam. A learner might have ten minutes for a quiz during lunch and four hours for a timed mock on the weekend. When they come back on Monday, which score should guide their study plan?

Consider two **illustrative sessions** from one learner.

| Session | Correct answers | What the learner sees in the proposed update |
| --- | ---: | --- |
| Short quiz | 10 of 10 | Practice average **100%** across one quiz |
| Timed mock exam | 108 of 180 | Latest full mock **60%** across 180 questions |

Averaging the two percentages equally gives **80%**. That hides how the learner performed over a full exam. I chose to show the latest mock with its date and raw score, alongside the practice average and quiz count. The app’s 70% practice target is a study goal. It does not predict whether someone will pass the certification exam.

## What I prioritized

I directed AI-assisted development and set the acceptance criteria for the scoring update. I put reliable feedback ahead of adding questions. I also kept editorial changes separate so we could check the scoring rules against the same 410 question IDs.

| Risk | Decision | How we checked it |
| --- | --- | --- |
| Seeing the answer could inflate a score. | Lock the first response when instant feedback appears. Allow revisions in timed mode until submission. | Try changing a wrong answer in both modes and verify which answer counts. |
| An explanation could point to the wrong letter after a shuffle. | Identify each choice independently of where it appears on screen. | Check every one of the 24 possible orders for a four-choice example. |
| A correction could penalize someone midway through an older session. | Keep completed scores. Give credit for an attempted item with an outdated answer, and exclude that credit from mastery calculations. | Restore an older session and check the score and learning history separately. |

## Test results

The Android debug build succeeded on January 1, 2027. **127 automated tests passed across 18 suites** with zero failures, errors or skips. The question bank retained all 410 identifiers and the standard mock still uses 180 questions over 240 minutes.

The proposed update builds on version 2.1 (build 23). It remains under review. The automated checks cover software behavior. They cannot establish whether learners choose better study activities or improve their exam performance.

## Next decision

On a test phone, I’ll start a quiz, install the update, force the app to close and reopen it. The learner should find the same question, answer order and saved progress. Revealed answers should stay locked, while unsubmitted timed answers should remain editable.

Then I’d show the two example sessions to learners and ask them to identify their full mock result and explain what they would practice next. I’d record how many can do both without help. If learners still interpret the practice target as a pass prediction, I’d revise the wording before expanding the question bank.

---

[Back to featured projects](../../README.md#featured-projects) · [Justo Negron Sanchez on GitHub](https://github.com/justonegronsanchez-png)
