# CrowdWise · Make design review

This is a revision of the linked Make prototype, not a separate Design file or the production build. The remaining prototype phases were requested together. Keep the five hash destinations and use in-section states for activities. No new runtime dependencies.

| Review phase | Files and decisions | Check / constraint | Next |
| --- | --- | --- | --- |
| Shared foundation | `src/ui.tsx`, `src/index.css`, `src/App.tsx`: keep the language switch, navigation and Manrope / Inter. Use the CrowdWise mark in `public/crowdwise.svg`. | TypeScript. No accounts or data service. | Home |
| Home | `src/Home.tsx`, `public/hero*.webp`: keep the original photo, use smaller derivatives, separate the three learning benefits from the four journey destinations. | TypeScript. Resume targets the next incomplete activity, not a saved question. | Learning |
| Learning | `src/Learning.tsx`, `src/Assessment.tsx`, `src/curriculum.ts`: five illustrated lessons with objectives, reading, examples, takeaways and a separate assessment at the end of each. No baseline. | The final covers all five modules and requires all five module assessments. Results are not a certification. | Final assessment |
| Games | `src/Games.tsx`, `public/{spot,choices,myths}.webp`: discovery, a branching festival route, and binary statements. The first route choice changes the second situation; both paths converge at the aid point. | TypeScript. Discovery awards one point per unique hazard; replays replace rather than accumulate scores. | Venue |
| Venue | `src/Simulation.tsx`, `src/Venue.tsx`, `src/venue3d.ts`: lazy-load a WebGL concert venue with an orbit camera. The overhead map uses the same decisions and authored crowd layout. | Neither view models pressure or predicts events. | Dashboard |
| Dashboard | `src/Dashboard.tsx`: the ring tracks five completed modules plus the final. Module, final and optional practice results are separate. Show missing scores as unavailable. | TypeScript. Profile and results are React session state only; nothing survives reload. | Review |

## Approved design foundation and Home

- Preserve the existing palette, photography, bilingual copy and hash routes. Use consistent outline icons and shared surface, focus and button tokens. The lazy simulation route gets a static, venue-shaped skeleton; synchronous views remain populated immediately.
- Keep Home's early-warning stories and four-part journey. Add a five-module preview, entry points for games and the illustrated venue, and a closing guest CTA. Home and Profile resume the learning course; optional practice remains directly accessible.
- Scope image state to the asset source so one failed illustration cannot hide the next.

## Navigation and progression

- Use **Home · Learn · Interactive Games · Real-Life Simulation · Profile**. Preserve `#learning` and `#dashboard` for existing links. Assessments remain in Learn and results remain in Profile.
- Follow [the final CrowdWise design prompt](crowdwise-design-prompt.md). Modules count after explicit reading confirmation and submission of both questions. Allow retries without penalty and keep the latest result. The final assessment requires all five modules, not Games or Simulation. Resume goes to the first unfinished module, then the final, then Profile.
- Regression checks: `node --experimental-strip-types --test tests/progress.test.mjs` on Node 22. No test framework dependency.

## Account design (not implemented)

Keep educational content, assessments, games and simulation open to guests. Show session results in Profile. Offer sign-in there and at completion for cross-device saving and history, never as a sixth navigation item. Ask before attaching guest results to an account; never silently overwrite existing progress. A production account must support recovery, logout and deletion, with progress scoped to the authenticated learner. Authentication method and storage still require approval.

Proposed flow: Guest Profile → optional sign-in → review current-session progress alongside existing account progress → explicitly choose what to import or skip → return to Profile. Cancel, network failure or a conflict must leave both sets of results unchanged. Explain what is saved before any transfer, and what deletion removes before confirmation. The current prototype does not ask for credentials or show a sign-in action that cannot work.

## 3D venue and release gate

The interactive venue renders 3D meshes with perspective and depth testing. Drag or use the camera controls to orbit, tilt and zoom. The overhead map provides the same four inspection points and decisions and remains available on devices without working WebGL. Neither view models crowd pressure, movement physics or real venue safety.

The upgraded renderer uses bevelled meshes, procedural attendee instances (with a batched mesh fallback), metallic–roughness lighting, a generated environment texture, surface-normal and cutout maps, shadow mapping, emissive fixtures, a reduced-resolution planar reflection, bloom, depth-of-field blur, and depth-clipped light shafts. Indirect light and contact occlusion are approximations, not ray-traced global illumination or screen-space AO. Rendering is on demand, and the canvas is capped at 1280px wide.

Before release, benchmark the venue on representative lower-end phones and desktops. Proposed acceptance targets: usable in 3 seconds on a throttled mobile connection and sustain 30 fps while moving the camera. Verify context-loss fallback, keyboard controls, reduced motion, non-gesture inspection and decision parity. These are proposed targets, not measured results.

## Handoff constraints

- Check desktop navigation at 1280 and 1440, menu and lesson selector at 768 and 390. Keep a non-gesture alternative to venue markers. The lightweight map is also available on graphics failure.
- Reference material: [HSE risk assessment](https://www.hse.gov.uk/event-safety/crowd-management-assess.htm), [HSE crowd controls](https://www.hse.gov.uk/event-safety/crowd-management-controls.htm) and [St John Ambulance primary survey](https://www.sja.org.uk/first-aid-advice/primary-survey/). No endorsement is implied. Obtain qualified safety and Telugu language review before public use. Do not prescribe a universal route or local phone number.
- No project support address was supplied. Contact directs attendees to the venue organiser, not a fictional support desk.
- Decide on browser storage and clearing controls separately. Test real Safari, Chrome, touch devices and assistive technology before release.
