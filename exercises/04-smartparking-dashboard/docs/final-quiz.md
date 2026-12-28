# SmartParking final quiz

## Questions

### SP-06 · Quality review

1. After Escape, where should keyboard focus return? A First navigation link · B Dialog opener · C Page heading · D Nowhere
2. What does 100 Lighthouse Accessibility establish? A Full WCAG compliance · B Keyboard tests can be skipped · C The scored automated checks passed · D Every possible color pair passed
3. After confirmation removes the trigger, how would you verify that keyboard and screen-reader users understand the result and can continue?

### SP-07 · Reproducible evidence

4. Which Mermaid diagram best shows the order of interactions between the user, dialog, JavaScript and DOM? A Pie · B Sequence · C Git graph · D Entity relationship
5. What best demonstrates that a teacher can reproduce the documented setup? A Screenshot · B Author assurance · C Repeating the documented commands from the root with the specified tools · D Perfect Performance score
6. Compare evidence from screenshots, automated tests, Lighthouse and hands-on keyboard checks. Give an example one method could miss and another catch.

## Predictions and assessment

Both rounds were answered in order with feedback between rounds. No retries or unanswered questions remain.

| Question | Learner's prediction | Answer and reasoning | Points |
| --- | --- | --- | ---: |
| 1 | A | B. Escape leaves the report intact. Returning to Mark as fixed keeps the user at the point where they paused. Jumping to navigation loses that position. | 0 |
| 2 | A or C. Not sure if WCAG is included in Lighthouse tests. | C. Some checks address WCAG criteria. The scored checks can pass while a keyboard user loses their place. The prediction included C but left A open. | 0.5 |
| 3 | They can continue with their regular workflow. I am hoping their software would read out Confirmed or something. Seeing keyboard users should see it immedatiely. | Both audiences identified. Confirm with the keyboard, check visible focus on Current fault reports, zero faults and the specific result. Listen with a screen reader and try the next navigation step. Expecting feedback leaves its delivery untested. | 0.5 |
| 4 | B | B. A sequence diagram gives each participant a lifeline and orders messages from top to bottom. | 1 |
| 5 | C (this is not really needed). They will see the screenshot and maybe visist the site. | C. A teacher may only need a quick preview. Repeating setup from a clean checkout establishes the separate claim that the instructions work. | 1 |
| 6 | Screenshots dont captures keyboard navigation. Lighthouse captures a lot including contrasts. | Correct about static images and sampled contrast. Complete the comparison by testing count and message changes with DOM assertions and using real Tab and Escape in Chrome. A substituted dialog can pass the assertions while native focus restoration fails. | 0.5 |

## Quiz summary

| Knowledge area | Assessment |
| --- | --- |
| Visual evidence and its limits | 🟢 Good reasoning about what a still image misses |
| Diagram choice and setup | 🟢 Good foundation in sequencing and reproducibility |
| Automated checks and announcements | 🟡 Developing a way to verify what users perceive |
| Focus restoration | 🔴 Needs practice distinguishing cancellation from removal |

**Strength.** Recognizing that a screenshot cannot demonstrate keyboard navigation.

**Highest priority.** Predict which element survives each exit. Open the dialog twice from the keyboard. Escape the first time and confirm the second. Before pressing Tab again, identify the visible outline and compare it with the active element. Repeat with a screen reader and record what it actually announces.

**Final score — 3.5/6.** SP-06 earned 1/3 and SP-07 earned 2.5/3. Two correct, three partially correct and one incorrect across six questions.
