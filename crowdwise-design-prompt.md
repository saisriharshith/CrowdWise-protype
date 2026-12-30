# Final CrowdWise design prompt

Design CrowdWise as a bilingual English and Telugu public-safety learning experience for people attending busy events. Preserve the navy and amber palette, approachable editorial typography and cinematic event imagery.

## Brand mark

Use a bold **C** with a directional arrow through its opening, paired with the title-case **CrowdWise** wordmark in Manrope ExtraBold. The arrow is a brand symbol, not a real-world navigation instruction. Keep the lockup single-colour on solid backgrounds and reserve amber on navy for the app tile. Do not add outlines, shadows, gradients, or extra detail.

- `public/crowdwise.svg`: amber-on-navy app icon and favicon. Use the icon alone at favicon size.
- `public/crowdwise-black.svg`: transparent, single-ink mark for light backgrounds and monochrome print.
- `public/crowdwise-white.svg`: transparent, reversed mark for dark backgrounds.

Keep the symbol and wordmark close enough to read as one unit, and leave clear space around the whole lockup. Use the same symbol geometry in every variant.

## Learning & Assessment — mandatory, no exceptions

**Flow:** Learn → Understand → Visualise → Key Takeaways → Module Assessment → Feedback → Next Module → Final Assessment → Dashboard.

1. **Introduce the module.** Start with its title, learning objectives and an estimated reading time. Tell learners what they will understand by the end.
2. **Teach before testing.** Present the complete educational content before any question or assessment action. Use plain English and equivalent Telugu, short paragraphs, realistic event examples, and practical actions framed by the conditions in which they are safe.
3. **Build visual understanding.** Use relevant event illustrations, crowd-flow diagrams and warning-sign examples with captions, text equivalents, and readable labels. Explain what the visual shows; do not present an illustration as a prediction or pressure measurement.
4. **Summarise the key takeaways.** End the lesson with a short, memorable recap. Put an explicit reading confirmation and the assessment entry at the end of the module.
5. **Assess the current module only.** Never show an assessment before its corresponding content or list assessment entry points at the start. Give each module its own independent assessment with questions grounded in that module. Use multiple-choice, scenario-based, and accessible visual identification questions where appropriate.
6. **Give feedback and a next step.** Show the score, the learner’s answer, the correct answer, and why it is correct or why the learner’s choice was not. Offer a content review, a retry, and a clear next-module action. Completing the reading and submitting the full module assessment counts as completion; scores remain separate from completion. Let learners revisit any completed module.
7. **End with one comprehensive assessment.** Clearly distinguish it from the module assessments. Unlock it only after all five required modules are complete. Games and Simulation are optional practice and never gate the final. Show a clear route from final results to the dashboard in **Profile**.

**Remove the baseline knowledge check.** Do not use a pre-assessment, entry quiz, baseline score, or score-change chart in this journey.

## Navigation, progress and implementation

- Keep exactly five primary destinations: **Home**, **Learn**, **Interactive Games**, **Real-Life Simulation**, and **Profile**. Preserve the existing hashes. The module selector routes to educational content, never directly to module questions. Continue leads to the first unfinished module, then the final assessment, then Profile.
- Apply the same hierarchy, wording and state changes in Figma screens and React. Include module introduction, reading and visual sections, takeaways, assessment in progress, feedback, final locked and unlocked states, and the Profile results view. Show counts and status labels without relying on colour alone.
- Keep module results, the final result, and optional practice separate. Report empty states as “not taken” or “in progress,” not as zero scores. The preview uses guest session state only; reloading clears it. Don’t imply account or cross-device saving is available.
- Include visible keyboard focus, non-gesture alternatives, labelled controls, and layouts that reflow without hiding or clipping content in either language. Do not use a timer as a reading or assessment gate.
- Keep the safety disclaimer and trustworthy references. CrowdWise builds awareness; it is not a certification, emergency service, or crowd prediction tool. Obtain qualified safety and Telugu review before public release.
- The concert venue uses real 3D geometry and a perspective orbit camera, with the same authored stages, inspection points and decisions available on the 2D map. Keep the map usable if 3D is unsupported or graphics fail.
