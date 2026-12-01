# Pre-Service Teaching Toolkit

A shared UW–Whitewater Toolkit with separate HEALTHED 445 and PEPROF 437 workspaces. Shared repository: https://github.com/hollettn-prog/pre-service-teaching-toolkit. Planning pages: https://hollettn-prog.github.io/pre-service-teaching-toolkit/. The existing Apps Script deployment has not been changed.

## Review

- Open `index.html` or run `npm run preview` and visit http://127.0.0.1:4175/.
- HEALTHED 445: nine workspaces aligned to the current course 883180 redesign assessments.
- PEPROF 437: eleven workspaces aligned to course 848629 **below** “Things to Change for next semester,” including Midterm and Final. Current student-facing modules were read neither as templates for changes nor edited.
- New WISE revisits: M4 management, M6 responsive teaching, and M7 assessment. M3 is retained. All use the existing Project School Wellness WISE explainer with different application prompts, not additional classroom-observation footage.
- Local drafts are separated by course, module, and schema version. Portable JSON is a reopenable backup; the Word-compatible document or PDF is the artifact.

## Structure

| Location | Purpose |
| --- | --- |
| `src/catalog-builder.py` | Course-specific prompts, criteria, assignments, and WISE labs |
| `src/app.js`, `src/app.css` | Shared accessible interface and local draft/export behavior |
| `index.html` | Self-contained planning app; no Google connection |
| `apps-script/ToolkitV2.html` | Same interface for the Apps Script web app |
| `apps-script/ToolkitV2.js` | Optional student-owned Drive working copies |
| `apps-script/LegacyCode.js` and legacy HTML files | Preserved original routes and functions |
| `canvas/` | Prepared integration snippets and exact assignment destinations; **not applied** |
| `MIGRATION.md` | Repository, Apps Script, and Canvas migration boundaries |
| `VERIFICATION.md` | Checks and remaining limitations |

## Build and test

`npm run build` regenerates the catalog, static page, and Apps Script page. `npm test` runs preservation, assignment, data-validation, and backend behavior tests. No dependency installation is required.

The current Apps Script source came from `hollettn-prog/uwwidc`, commit `8cf86ec2f22b9da5feb1f2200e656846aac62738`, folder `apps-script/pre-student-teaching`. Legacy source is unchanged except the default web-app route and a confirmed array/JSON parsing error in the legacy HEALTHED module configuration. No clasp binding, credential, student record, or private Canvas backup is included.

## Submission stays course-specific

HEALTHED 445 retains one Word/PDF upload per current Canvas assignment. PEPROF 437 retains its existing Toolkit folder URL submission and instructor-view access check. The app never submits to Canvas, posts grades, grants Drive access, or requires another professional ePortfolio submission.

The Drive bridge needs the existing Apps Script deployment and its university account permissions. It is not available merely by publishing a GitHub Pages site. No live Drive save/reopen is claimed before deployment and a university-account check.
