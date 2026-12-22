# Sanskrit Studio — English preview

The current UI goal is an engaging, interactive English course preview. The user explicitly authorized changes to the course and deferred translations. This is separate from approval and publication of the English lesson manuscripts.

Preview: http://127.0.0.1:4225/learn-sanskrit?dev=true&lang=en

## Reader experience

- An illustrated course introduction, a resume card, real study progress, and ten expandable stages make the 80-lesson path navigable.
- Search accepts Roman text without diacritics, including lesson identifiers. Filters show all, unexplored, or studied lessons.
- Each stage supplies eight flip cards. Cards support keyboard activation and left/right navigation.
- Every lesson has Explore, Practice, and Apply steps, plus a full reference view. All steps remain freely accessible.
- Explore preserves the explanations, worked examples, and the shared two-book placements between whole blocks.
- Practice supplies two authored checks per lesson: a multiple-choice question and typed retrieval. Explanations, retry, round review, and an IAST insertion keyboard support learning.
- Apply preserves the open-ended tasks, hidden answer explanations, notebook, and mastery check. Marking study produces a modest celebration and a link to the next lesson.
- Sources remain at the end. Original Sanskrit and source distinctions remain intact.
- Notes, study markers, and checked attempts are local to the device. Existing notes and study keys are preserved. Attempts are invalidated when lesson or practice content changes; restored correctness is recomputed.
- Quick checks and study markers are explicitly distinguished from proficiency assessment. No streaks, invented achievements, or automatic mastery claims are used.
- Layouts accommodate narrow screens, keyboard focus, and reduced motion. Storage failures produce a visible message without blocking reading.

## Content and release boundaries

`content/data/learn-sanskrit-ui.json` holds the course-specific English interface dictionary. `content/data/learn-sanskrit-practice.json` holds 80 recall cards and 160 checks. These are emitted inside the dedicated course asset; private exercises are not imported into JavaScript or copied into an independent public practice asset.

English manuscripts remain in `content/drafts/articles/`. Public and localized course assets remain `null` until their existing release conditions pass. Normal mode, non-English review mode, and the offline reader cannot access English drafts. A future localized release additionally requires all interface strings and a complete translated practice bank whose `sourceHash` matches SHA-256 of the serialized English bank. No translations were authored for this UI goal.

## Verification — 22 December 2026

- 343 unit tests pass, including answer normalization, preservation of phonemic distinctions, restoration of stale/malformed attempts, practice-bank validation, guided section extraction, and the interface/practice translation gate.
- Translation completeness checks pass for the existing released content. New English course copy stays within the course release gate.
- Angular production compilation passes with stylesheet-budget warnings below the error limits.
- Keyboard and storage-failure checks also pass at 320px with reduced motion: focus follows the selected step and question, flashcards expose their content to assistive technology, Enter submits typed answers, and failed saving preserves the on-screen note with a visible message.
- A browser pass completes every guided lesson and all 160 checks. It exercises wrong answers and retries, diacritic insertion, reload/restoration, stale attempts, notes, study markers, reference view, source disclosure, both shared book placements, flashcards, search, filters, and mobile layouts. Normal-mode and localized draft exclusion pass; there are no page errors.
- The full `npm run build` passes, including share-page generation and automatic offline packaging. The reader directory and ZIP contain 35 editions, 176 scripture works, 687 chapters, and 667 referenced images. Draft course content is excluded.
- Installed Chrome verification uses the actual toolbar action in an isolated profile. With networking disabled, article reading and decoded images pass in all 35 editions with zero HTTP(S) requests, failed resources, or page errors. English drafts remain inaccessible even with the dev query. ZIP compressed-data integrity passes.

The earlier Dhanurveda draft-validation blocker is no longer present in the workspace. That manuscript was not edited for this UI task. The current full root build, final production compile, and automatic offline package all pass.
