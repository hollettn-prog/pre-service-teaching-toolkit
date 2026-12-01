# Verification record — December 1, 2026

## Passed

- Eight automated tests: twenty assignment routes/field sets; current HEALTHED M1/M2 scope; four WISE prompt sets; cross-course and long-text rejection; old-document preservation; full-text save; no duplicate creation after an inaccessible draft; identical static/Apps Script interfaces.
- All twenty workspaces render in Chrome (nine health, eleven PE).
- A 9,188-character multiline M1 response survives a page reload and its final marker appears in the full artifact export view.
- Opening PEPROF M1 does not contain the HEALTHED M1 test text.
- WISE M4 notes append to the selected artifact field without erasing other work.
- Canceling Reset preserves the draft.
- Mobile layout tested at a narrow viewport: no horizontal document overflow; desktop and mobile screenshots inspected.
- Purple gradient, white background, lavender/gray grouping, visible keyboard-focus styles, semantic headings, labeled fields, and status messages are present. This is not an automated WCAG certification.

## Remaining checks before deployment

- Browser download-event capture was interrupted. Portable JSON download/restore and Word file opening need final end-to-end verification. The download controls are implemented, but a completed downloaded-file check is not claimed.
- Print CSS renders static full answers instead of clipped textareas. A multi-page printed PDF must still be inspected.
- Drive save/reopen needs a university-account check on a staged Apps Script deployment; backend behavior has only been tested with mocks.
- The existing WISE clip and its approved pause points are reused from the M3 pilot. Current YouTube playback/caption availability was not reverified; each new lab has an instructor-written text alternative, not a purported verbatim transcript.

## Canvas changes actually completed

Three new pages were saved and verified unpublished:

- [M4: Protect Participation and Keep the Skill](https://uwwtw.instructure.com/courses/883180/pages/m4-wise-video-lab-protect-participation-and-keep-the-skill)
- [M6: Decide What to Check Before You Reteach](https://uwwtw.instructure.com/courses/883180/pages/m6-wise-video-lab-decide-what-to-check-before-you-reteach)
- [M7: Make an Assessment Decision You Can Defend](https://uwwtw.instructure.com/courses/883180/pages/m7-wise-video-lab-make-an-assessment-decision-you-can-defend)

Each page is linked from its corresponding HEALTHED redesign Learning Materials page. Existing module lists and assignment objects were not changed during this work. No items were published, unpublished, or deleted; no grades, rubrics, settings, or submissions were changed. No PEPROF Canvas content was edited in this task.

## Approved publication and connection completed

On December 1 the instructor explicitly approved creating the shared repository, publishing its planning pages, and connecting both courses’ redesign assignments.

- Repository: https://github.com/hollettn-prog/pre-service-teaching-toolkit
- Published planning pages: https://hollettn-prog.github.io/pre-service-teaching-toolkit/
- All twenty hosted course/module routes loaded with their correct assignment return links.
- All nine HEALTHED 445 and eleven PEPROF 437 redesign assignments now contain the matching interactive workspace link. Original descriptions were extended rather than replaced.
- Saved-page checks preserved displayed points, submission method, due/availability dates, and rubric content. Publication controls matched before/after where rendered at capture; the M4 health initial control had not yet rendered, but its previously published state was retained and no publication control was used.
- Both complete module inventories retain the same titles, item links, and item order. No current assignment object was edited, moved, deleted, or replaced.
- Canvas publication states were not changed. Grades and student submissions were not opened or altered.
- The existing Google Apps Script deployment and older Drive documents remain unchanged. The published planning pages use browser drafts and file exports; they do not claim live Drive integration.

The earlier download/print and university Drive checks listed above remain accurately scoped; this publication does not claim those additional checks were completed.
