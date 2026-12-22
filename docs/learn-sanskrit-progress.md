# Learn Sanskrit implementation and editorial record

Current publication status: the user explicitly enabled the English course on 22 December 2026. All 80 unchanged manuscripts are now in `content/articles/`; normal navigation and the offline reader receive the English course. Translations remain deferred. The earlier draft-only and approval-blocked entries below are historical.

Current UI work: see [Sanskrit Studio](learn-sanskrit-studio.md). The user subsequently authorized an interactive English redesign; the historical approval-blocked record below concerns the earlier publication goal. English manuscripts still remain drafts.

Goal: create a progressively taught Sanskrit section that takes a beginner toward advanced, independent competence. Completion requires substantive teaching and practice through the advanced stages, not only a syllabus, links, or completion buttons.

## Course contract

- The curriculum contains 80 ordered lessons in 10 stages, defined in `content/data/learn-sanskrit-curriculum.json`.
- Each lesson needs an explanation, worked examples, active practice, explained answers, cumulative retrieval, a practical mastery criterion, and sources. Stage assessments require reading and production rather than recognition alone.
- Classical Sanskrit is the main course. Vedic, Pāṇinian grammar, manuscripts, and specialized genres are advanced introductions supported by reference-work methods; do not equate an introductory lesson with specialist qualification.
- Advanced competence is demonstrated by an unseen reading portfolio, grammatical explanations, composition, revision, and oral work. A reading checkbox or passing a small quiz is not proof of fluency or professional qualification.
- Pedagogical examples are original course examples and must be labelled separately from quotations. Historical textual readings must identify their edition and passage and preserve uncertainty and interpretive distinctions.
- No external links in teaching prose; gather sources at the end. IAST is preserved when translating explanations; Sanskrit examples, numerical references, internal paths, and factual qualifiers stay intact.

## Publication workflow

English lessons awaiting approval live at `content/drafts/articles/learn-sanskrit-*.md` and carry `learnSanskritLesson` metadata. They are a dedicated course rather than chronological history articles. The review route is `/learn-sanskrit?dev=true&lang=en`, with lessons at `/learn-sanskrit/<lesson-id>?dev=true&lang=en`.

Do not move lessons into published directories or author their translations before explicit English approval. Once the full English course is reviewed, use the repository's source hashes and all configured translation languages (currently including Hebrew) for the release gate. An incomplete edition must not release with English fallback.

On 22 December 2026 the user selected “Review later; continue drafting the course” and explicitly instructed: “we will do the translation later.” Continue the entire English course first. Do not request more interim approvals or start lesson translations. Completed English still needs explicit approval before publication. The previously authored interface labels can remain; they do not constitute translated lessons or a localized course release.

The course's release code therefore separates complete approved English from localized release. English can publish after every English lesson is approved; localized assets remain withheld until all configured lesson translations and course copy pass. The normal translation check reports deferred missing course translations as pending, while `node scripts/check-translations.js --require-sanskrit-translations` is the strict audit for the later translation phase. Stale or malformed translations that exist are still errors.

## Remaining acceptance work

- [x] All 80 English lessons authored, including cumulative assessments and advanced portfolio tasks.
- [ ] Final editorial and specialist review of the complete English manuscript.
- [ ] Full English text presented and explicitly approved.
- [ ] Later translation phase, explicitly deferred by the user: all approved lesson text, exercises, answers, metadata, and course interface translated directly into every configured language before localized release.
- [x] Section and lesson navigation works in both directions in the English draft; the existing article membership audit covers normal/dev modes and all released locales. Localized course editions remain withheld pending later translations.
- [x] Course search, saved practice/progress, answer disclosure, accessible mobile reading, and resume behavior verified.
- [x] Normal mode exposes approved complete content only; English drafts are visible only in English dev mode.
- [ ] Generated article, course, and search assets inspected across languages; translation check and production build pass.
- [x] Offline extension build and packaging are implemented in the root postbuild lifecycle and verified independently in an installed browser with networking disabled. Unapproved course routes remain unavailable there.
- [ ] The complete root website build reaches the postbuild packaging step without unrelated private-input validation failures.

## Verified milestone: 22 December 2026

- All 10 English stages are drafted: 80 lessons, 83,210 whitespace-delimited words including tables and exercises. No planned lesson remains a syllabus-only placeholder. English approval and final editorial review remain pending.
- The reader and course generator are implemented. Pending lessons display a preparation label rather than a dead lesson link. A catalogue search, answer disclosure, local notes, content-hash-based study markers, and resume action are available.
- The nav entry appears only when the course service has available content; unapproved review content is limited to English dev mode on the website. Disabling dev mode invalidates in-flight draft responses. Localized and offline requests do not load English draft assets.
- Course URLs participate in the shared language serializer and internal-link localization. The course reader uses the full-width layout. Its two shared book recommendations use the shared safe-block offsets within teaching prose, without a book sidebar.
- Final `npm test`: 333 passed, 0 failed. This includes publication gating, stale translation withdrawal, localized section headings, draft override isolation, request-lifetime handling, localized/bundled URL generation, package integrity, preservation of valid outputs after failed private review validation, and the complete source/section membership audit.
- `npm run check-translations`: passed for current published content and the newly authored course interface strings. This does **not** assert that course lesson translations exist. They are explicitly deferred by the user.
- `npx tsc --noEmit -p tsconfig.app.json`: passed after the completed reader changes. The Angular development build also compiled successfully.
- Independent table transcription check: 627 Devanagari–IAST pairs, no mismatches. This verifies transcription pairs, not every grammatical assertion; manual source review remains part of the editorial process.
- Browser checks use installed Chrome for Testing with a dedicated task profile. Managed Google Chrome would not create the automated tab; Chrome for Testing works. Task-specific browser, research, transcription, and interface-authoring helpers were removed after this verified drafting milestone; the running server log remains in `.codex-tmp/learn-sanskrit-dev.log`.
- Browser pass across all 80 drafted lesson routes succeeded with no page errors, including answer disclosure on each lesson. Desktop/mobile layout, saved notes and study state, catalogue search, normal-mode exclusion, and localized draft exclusion also passed. A subsequent mobile check of lessons 11, 73, and 80 verified both shared inline recommendation placements, answer disclosure, and no page overflow.
- The full `npm run build` was attempted and failed during `build-content` on the pre-existing `content/drafts/articles/dhanurveda-chapter-01.md`: `Scripture commentary needs final Sources`. The draft explains 240 of the chosen edition's 455 verses and has no Sources section, so adding a footer would not complete it. It was already untracked at task start and has not been edited. The course builder can be run independently for English review. Do not report the full root build as passing until this separate input is completed or resolved under the user's instructions.

## Integration and offline audit: 22 December 2026

- `npm run build:offline` built the complete published reader and ZIP. The root `postbuild` now runs the same packaging command after share-page generation. A separate Angular entry point uses hash routing in the bundled `newtab.html`, without ads, remote fonts, or backend SDKs.
- The package audit verifies 35 released editions, their article/story/search assets, 176 scripture works, 687 chapters, and 667 referenced local images. Reference URLs remain metadata; outbound anchors are disabled. The manifest has a toolbar action and no new-tab override or host permissions.
- Installed Chrome for Testing 159 verification used an isolated profile and the actual extension toolbar action through Chrome's debugging API. Installation opened no reader tab, and Chrome's normal new tab remained normal. With networking disabled, article reading, language switching, and image loading passed in all 35 editions. Search, both published blogs, scripture chapter/verse navigation, mobile reading, and English-draft exclusion also passed. There were zero HTTP(S) requests, failed resources, or page errors.
- New package tests reject missing stories, search records, chapters, and images; remote resources; draft assets; and an iframe-based entry point. Publication-only content generation skips private review inputs while the normal review build remains strict.
- The source membership audit found 48 translated article headers missing their English period identifier across three historical articles. Only those metadata lines were restored. Translation bodies, titles, excerpts, and source hashes were verified unchanged. The shared section service was exercised in both directions, including ancestors and localized labels, for every article in every released edition in normal and dev modes. No existing historical article is a Sanskrit language lesson, and none was reassigned to the course.
- A previous failed scripture review build had left 470 of the catalogue's chapter files absent. Complete published Sanskrit chapter assets were restored from the independently generated canonical published build, preserving private drafts. The course-to-Upaniṣad-source link and return navigation passed in the local browser. Scripture input validation now runs before replacing existing public outputs; a regression test checks preservation after an invalid private draft.
- After the shared routing configuration change, a new browser pass covered all 80 English lesson routes, answer disclosure, both inline recommendation placements on every lesson, source-text navigation, return navigation, and normal-mode draft exclusion. It completed with zero page errors. Earlier attempts overlapped live asset regeneration and development reloads; the final pass used the settled website artifacts.
- A fresh final offline build passed after the build and routing changes. The installed-browser matrix was repeated across all 35 editions with zero HTTP(S) requests, failed resources, or page errors. A further English/Hindi/Arabic check verified the nested verse fragment, the verse's actual position in the viewport, and a reference click that opened no page or tab. ZIP inventory and full compressed-data integrity checks passed. Task-specific verification scripts, profiles, research inputs, and logs were removed afterward; normal build output and the running local server were retained.

The full root production build and all-English editorial approval remain incomplete. The independent offline package does not imply that the root website build passed. The pre-existing Dhanurveda review input remains unmodified.

Do not mark the goal complete while any acceptance item remains open. Preserve unrelated pre-existing `.codex-tmp/` inputs and untracked scripture drafts.

## Completion and blocked audit: 22 December 2026

The drafting turn completed the 80 English manuscripts; the following integration turn completed offline packaging, navigation/membership corrections, and verification. Both ended with English publication awaiting the user's deferred review. This third goal turn revalidated the same condition from the actual source metadata: 80 planned lessons, 80 structurally valid English drafts, zero approved lesson sources, and a `null` public course asset. The local review endpoint still responds successfully. No subsequent user message supplies English approval.

The objective is not complete: public learners cannot yet access the course. AGENTS.md line 9 requires English drafts to remain outside the published directories until approval. The user explicitly deferred review and translations, so neither publication nor lesson translation is authorized at this point. Further content revisions should follow the user's review rather than silently changing the review copy. The unrelated Dhanurveda draft is also still incomplete at 240 of 455 verse explanations, with no Sources section, so the full root-build blocker remains.

The goal is at an approval/external-input boundary, not a completed release. Resume after the user reviews the English manuscript or requests specific changes. Keep the full beginner-to-advanced objective and the later translation requirement intact.
