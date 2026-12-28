[Zerø Azimuth Group](../../README.md) / Education

<img align="right" src="../../assets/school-bridge.png" width="116" alt="">

# School Bridge

**Justo Negron Sanchez, PMP** · Project lead · December 28, 2026

[One-page project brief (PDF)](School_Bridge_Project_Case_Study.pdf) · [Delivery decisions](#delivery-decisions) · [Pilot results](#pilot-results)

## The problem

A student can calculate 3 × 14 and still be unsure what a teacher wants when the worksheet says “show your work.” A German-speaking learner preparing for school in Florida needed a way to practice the classroom directions alongside the math.

I set a practical goal for Christmas Day. The learner should be able to open a lesson on their own phone, check the instructions in German, return to English and get help without losing their place.

## Plan and actual results

| Measure | Plan | Actual |
| --- | --- | --- |
| First delivery | December 25, 2026 | December 25, 2026 · on time |
| Direct spending | $0 | $20 · **$20 over budget** |
| Scope | Android, Florida, grades 5–9, English and German | Five subjects across all five grades |
| Release | A working pilot for the first learner | Pilot delivered. Google Play later approved version 1.0.1 for closed testing. |

The budget covers out-of-pocket spending in U.S. dollars through the pilot. Labor value and future operating costs are outside that figure.

## Delivery decisions

I set the scope, directed AI-assisted development, organized testing and coordinated the Google Play submission. Three decisions shaped the first release.

1. **Start with one destination.** I chose Florida and Android so I could finish the learning experience by the deadline. The pilot covered classroom English, language arts, math, science and social studies. A national rollout would have required additional curriculum review.
2. **Keep the lesson available offline.** I kept lessons, hints and progress on the phone. Students can switch languages in place and use built-in help without a connection. Fincho, the live tutor, needs an online service. Parent Mode lets an adult assign work and review progress.
3. **Separate release checks from learning outcomes.** A library upgrade exposed a crash in lesson and game layouts. Aligning the Android interface libraries resolved the crash in focused tests. I tracked remaining checks separately from the family’s feedback.

## Pilot results

| Evidence | What it establishes |
| --- | --- |
| 233 bilingual lessons, 233 review games and 2,204 multiple-choice items | The amount of practice material delivered |
| One learner received the app on schedule and the family confirmed live tutoring on the device | Initial delivery and use |
| Eight tutoring service tests passed with simulated responses | Behavior of the tested service paths under controlled conditions |

A single learner and a few days of feedback cannot establish academic gains. Three Android checks involving navigation, content counts and saved lesson position still need investigation. Translation resources also need review.

## What I would change

I planned for zero direct spending and spent $20. Next time I will estimate setup and ongoing expenses separately, set a spending limit and record a decision before the first unplanned purchase.

## The next pilot

I would start with ten lessons, one additional state and one more home language. I would measure whether learners can finish independently, explain an unfamiliar direction and keep their progress after switching languages. I would also track cost per learner.

For longer-term maintenance, I would separate shared classroom skills from state-specific material, assign local educators to review changes annually and have a second maintainer reproduce a release from the developer guide before expanding.

## Technical approach

The Android app uses Kotlin, Jetpack Compose and Room. A separate TypeScript and Node.js service on Google Cloud Run connects live tutoring to the OpenAI API. The application source, deployment configuration and learner records are outside this portfolio.

[Back to the portfolio](../../README.md)
