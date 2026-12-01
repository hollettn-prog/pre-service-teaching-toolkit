# Shared Toolkit migration

Approved repository: `hollettn-prog/pre-service-teaching-toolkit`.

## Preserve what students already use

1. Add the new repository without removing `uwwidc/apps-script/pre-student-teaching`, changing existing Pages URLs, or moving student Drive folders.
2. Keep the **same Google Apps Script project** and deployment identity if continuity of per-user saved document IDs is needed. Moving source to another GitHub repository does not require creating another Google project. A new Google project would have different user properties and would not automatically find earlier documents.
3. Keep `.clasp.json` local and untracked. It must point to the existing project only after its identity is deliberately checked. This package does not include an active binding, to avoid an accidental push.
4. In the existing project, replace the old `Code` file with `LegacyCode` (do not leave two copies of its functions). Add `ToolkitV2`, `ToolkitCatalog`, and the new backend. Preserve all other legacy files and the unchanged manifest/scopes. Stage a version for review before changing the live deployment.
5. The original interface remains available at `?legacy=1`; the new interface uses `?course=healthed445&module=m1` or `?course=peprof437&module=m1`.

## Working-copy preservation

- New Drive documents use `toolkitV2_<course>_<module>_doc` user-property keys. Older health and PE document IDs are never overwritten by the new backend.
- Earlier HEALTHED documents are exposed as a read-only link when no version 2 document exists. Relevant work can be reused deliberately; there is no silent field migration from the obsolete M1 assignment.
- Loading a version 2 Drive draft requires an explicit action and confirmation. Reset affects only the current browser draft. No Drive document is deleted or shared automatically.
- Existing PEPROF 437 M1–M3 legacy builders, save functions, and Word export functions remain in the source. PEPROF 447 and 475 remain accessible through the legacy interface; their course content has not been redesigned.

## Hosting and Canvas switch

1. Choose and approve the new repository name and whether its static preview should be public. Do not publish student work or private Canvas backups.
2. Verify the hosted static interface and, separately, the existing university Apps Script deployment. Use Apps Script links for optional Drive saving; use static links only when browser/portable drafts are the intended workflow.
3. Generate the final Canvas snippets with `node scripts/canvas-patches.mjs --base APPROVED_HTTPS_ADDRESS`. The tool rejects an unapproved/non-HTTPS address and keeps the original assignment IDs and submission methods.
4. Append the generated section to **redesign assignments only**, after reading the current description. Preserve all original directions, point values, rubrics, dates, submission settings, grades, and student submissions.
5. Keep Canvas items unpublished unless the instructor explicitly authorizes publication. Verify links after Canvas saves/sanitizes HTML. Do not add duplicate assignments or grade columns.

The instructor approved the new public repository and planning-page publication on December 1, 2026. Both courses’ redesign assignments are connected to the verified HTTPS planning pages. No Canvas content was published. A change to the existing Google Apps Script deployment remains a separate future action; it was not performed.
