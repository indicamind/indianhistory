# Sanskrit Studio — English course

The user authorized enabling the English course in normal navigation on 22 December 2026. All 80 English manuscripts are published without changes to their text. Translations remain deferred.

Course: `/learn-sanskrit?lang=en` (no dev flag required).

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

English manuscripts are in `content/articles/`. The complete approved English course is emitted for normal website navigation and the offline reader. Localized course assets remain `null` until every translation passes its completeness gate. Future unapproved revisions remain isolated in English dev mode. A future localized release additionally requires all interface strings and a complete translated practice bank whose `sourceHash` matches SHA-256 of the serialized English bank. No translations were authored for this UI goal.

## Verification — 22 December 2026

- 343 unit tests pass, including answer normalization, preservation of phonemic distinctions, restoration of stale/malformed attempts, practice-bank validation, guided section extraction, and the interface/practice translation gate.
- Translation completeness checks pass for the existing released content. New English course copy stays within the course release gate.
- Angular production compilation passes with stylesheet-budget warnings below the error limits.
- Keyboard and storage-failure checks also pass at 320px with reduced motion: focus follows the selected step and question, flashcards expose their content to assistive technology, Enter submits typed answers, and failed saving preserves the on-screen note with a visible message.
- A browser pass completes every guided lesson and all 160 checks. It exercises wrong answers and retries, diacritic insertion, reload/restoration, stale attempts, notes, study markers, reference view, source disclosure, both shared book placements, flashcards, search, filters, and mobile layouts. Normal-mode and localized draft exclusion pass; there are no page errors.
- The full `npm run build` passes, including share-page generation and automatic offline packaging. The reader directory and ZIP contain 35 editions, 176 scripture works, 687 chapters, and 667 referenced images. Draft course content is excluded.
- Installed Chrome verification uses the actual toolbar action in an isolated profile. With networking disabled, article reading and decoded images pass in all 35 editions with zero HTTP(S) requests, failed resources, or page errors. English drafts remain inaccessible even with the dev query. ZIP compressed-data integrity passes.

The preview milestone’s full build and offline checks above predate English publication.

## English publication verification

- The user explicitly enabled English publication. All 80 manuscripts were moved byte-for-byte into `content/articles/`, preserving the hashes used for saved study progress. No lesson prose or translations changed.
- Normal English navigation from Bhagavad Gītā chapter 8 exposes the course without a dev flag. All 80 normal-mode lesson routes and both shared book placements pass browser checks; practice, notes, answers, and mobile layouts also pass. Localized courses remain gated.
- All 343 tests pass in both the working tree and an isolated checkout of the committed sources plus this publication change. Translation checks pass with Sanskrit translations explicitly deferred.
- The isolated checkout passes the complete `npm run build`, including production compilation, share-page generation, and automatic offline packaging. Its website and offline reader/ZIP were copied to the normal build output paths.
- The ordinary working-tree build stops on the unrelated, untracked `content/drafts/articles/nirukta-chapter-09.md`: its `textSourceHash` is truncated and does not match the canonical chapter. That draft was preserved. It is absent from the isolated commit checkout and is not part of this publication commit.

- The installed extension opens through its actual toolbar action and exposes the English course from the Gītā reader. All 80 lessons, decoded book images, representative choice/typed practice, saved notes and study progress, and mobile navigation pass with networking disabled. There are zero HTTP(S) requests, failed resources, or page errors. ZIP compressed-data integrity also passes.
