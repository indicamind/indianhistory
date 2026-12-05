# Translation files

English stories and blogs live in `content/articles` and `content/blogs`. A translation uses the same filename in `content/translations/<language>/articles` or `content/translations/<language>/blogs`. The frontmatter needs translated `title`, `excerpt`, and `tags`, plus a `sourceHash` of the English title, excerpt, and trimmed Markdown body. The Markdown body is the complete translation. Shared IDs, dates, image paths, and citation URLs come from the English file during the build.

The configured language codes are listed in `scripts/translation-languages.js`, with native names and writing direction in `src/app/i18n/languages.ts`. Configured editions are not necessarily released editions: `src/app/i18n/available-languages.generated.ts` records which editions passed the content build's completeness gate.

Each language also needs a `site.json` object mapping every English interface and history-data string to its translation. `npm run check-translations` reports missing or stale story/blog files and the number of missing `site.json` entries. The selector exposes a language only when its complete site, story, and blog translations pass the build checks. Book titles and book descriptions remain in their published language.

## Released and in-preparation editions

The user requested seven additional language editions on 2026-10-31. Completed editions pass the full release gate and become available in the language selector. Unfinished editions remain configured but hidden.

| Edition | Code | Required site strings translated | Articles translated | Blogs translated | Status |
| --- | --- | ---: | ---: | ---: | --- |
| Italian | `it` | 583 / 583 | 48 / 48 | 2 / 2 | Released |
| Korean | `ko` | 583 / 583 | 48 / 48 | 2 / 2 | Released |
| Vietnamese | `vi` | 583 / 583 | 48 / 48 | 2 / 2 | Released |
| Turkish | `tr` | 583 / 583 | 48 / 48 | 2 / 2 | Released |
| Malay | `ms` | 583 / 583 | 48 / 48 | 2 / 2 | Released |
| Swahili | `sw` | 583 / 583 | 48 / 48 | 2 / 2 | Released |
| Filipino | `fil` | 583 / 583 | 48 / 48 | 2 / 2 | Released |

All seven requested editions have passed the full release gate with complete translations for interface strings, articles, blogs, image attributions, metadata, and search assets. Each translation includes the complete body, metadata, tags, image alt text and attribution, and a final Sources section with image credits. Original Prakrit, Greek, and Aramaic transliterations remain unchanged.

The approved Rani Durgavati article is included in all 33 translation editions, with its complete narrative, sources, alt text, captions, and image credits. The approved English text remains unchanged.

Run `npm run check-translations` and `npm run build` after any content change to inspect generated articles, blogs, search assets, section navigation, and share-page metadata across all released editions.

## Civilizational roots blog, 18 November 2026

The approved [civilizational roots blog](../blogs/how-deep-are-indias-civilizational-roots.md) is complete in all 33 translation editions. Each includes the entire narrative, title, excerpt, tags, 25 numbered comparisons, 53 image descriptions and captions, Sources and Image credits. Both replacement images at point 7 are included. Publication titles and book descriptions remain in their published language.

Every translation matches the approved English source hash and preserves image/reference targets, book identifiers, dates, numbered citations and factual qualifiers. Direct authorship and independent cross-review corrected material terminology, period labels and image details. No translation API or browser translation service was used. The shared renderer places the two book recommendations between complete blocks near one-third and two-thirds of the prose in every edition.

The completeness gate includes both published blogs in every released language; no English blog fallback is required.

## Blogs in history sections

Blogs can use the same `period`, `polity`, `themes` and `personalities` metadata as articles. Set the identifiers in the English source and every translated source. The content build carries the English membership identifiers into each localized blog asset; translated titles, excerpts and tags remain local to each edition.

The section service shares membership and ancestor rules between articles and blogs. Section pages list associated blogs under a separate, localized Blogs heading; home cards count blogs separately and stay visible when a section has blogs alone. Blog topic links and contextual back links use the same section definitions, including localized names. English dev drafts follow the existing blog visibility rules.

Published blogs also share the article upvote/downvote controls and aggregate reaction snapshot. Drafts hide the controls. Blog feedback labels are translated in every edition; saved choices, switching, removal and offline/local previews follow the existing article reaction service. Mobile blog image dialogs fill the viewport width, preserve image proportions, and keep the close control accessible while tall images scroll.

The civilizational roots post belongs to `indus-valley` and `indigenous-aryanism-out-of-india-theory` in English and all 33 translations. Its narrative, citations and source hashes are unchanged by these metadata additions.

## Colonization theme timeline awaiting English approval

The revised 140-bubble English timeline is under `content/drafts/articles/colonization-of-india-timeline.md` and can be reviewed at `/theme/colonization-of-india?lang=en&dev=true`. Its `themeStoryFor` metadata identifies an inline theme narrative, rather than a standalone article. It is excluded from normal views, translated previews and the offline extension. English approval must precede complete translations of the narrative, chapter dates, image captions, alt text and sources into all 33 editions. Theme stories use the same source and chapter hash checks and all-language release gate as personality timelines. See `content/drafts/colonization-theme-review.md` for scope and verification.

## Personality life timelines approved on 2026-11-12

The English bubble timelines for all 14 personalities with published articles have
been approved. Their source manuscripts now live in `content/articles/*-life-story.md`.
They are inline personality content, not separate biography articles, and remain
outside the article listings and article search index.

The original approved versions have now passed the shared translation gate:
**462 / 462** complete timeline translations (14 personalities × 33 languages),
with all 14 original timelines released. `npm run personality-translation-status`
reports 14/14 for every supported language. English source hashes and chapter
hashes match all existing translations. This completion applies to the original
approved versions; it does not approve or release the expanded English drafts
listed below. No translation API was used.

Every translated manuscript includes the full narrative, chapter headings and
dates, source notes and image credits. `sourceHash` covers the English title,
excerpt and trimmed Markdown body; `chapterSourceHash` also detects changes to
English chapter dates, qualifiers, identifiers and article memberships.

Each timeline is published only after **all 33 translations** pass its shared
validation. While a timeline is incomplete, approved English and complete localized translations can
be reviewed with `?dev=true&lang=<code>` on the personality page. Pending dev previews
are excluded from the offline extension in every language; the released original
versions are included. Unapproved English
rewrites still follow the separate draft approval workflow.

`npm run check-translations` validates existing translations and reports missing
personality timelines as pending unpublished work. Run
`npm run check-personality-translations` for the strict completion audit: missing
personality translations are failures. A successful build of the existing site
does not mean this timeline update is complete.

`npm run personality-translation-status` prints the current per-language counts
and the number of timelines that have cleared the full release gate.

## Expanded personality English review, 2026-11-14

Fourteen expanded English timelines now have 50 bubbles each under
`content/drafts/articles/`. See the [English review index](../drafts/personality-life-timelines-review.md)
for counts, dev previews, sources, and the three evidence-limited exceptions.
These revisions await fresh English approval. They shadow the original text
only in English dev mode; approved source hashes, existing translations, and
the shared release gate remain unchanged. The 462 existing translated timelines still cover the earlier approved text,
not these expanded drafts.
Do not translate or publish the expanded narratives before explicit approval.

## Personality image associations, 2026-11-15

The shared chapter image catalogue now covers all 804 bubbles in the other
18 English timelines, alongside Shivaji’s existing illustrated draft. All 33
translation editions include the image labels in site.json. Images are selected
by stable chapter identifiers, so adding them does not change the approved
narrative source hashes or release the expanded English drafts. Linked image
credits, local WebP/JPEG assets and the image viewer also work offline. See the
[image review and provenance table](../drafts/personality-images-review.md).

## Antisemitism theme hierarchy

`antisemitism` has five subthemes: `pre-christian-antisemitism`, `christian-antisemitism`, `islamic-antisemitism`, `national-socialist-antisemitism` and `international-socialist-antisemitism`. All six names, ranges, descriptions and the subtheme navigation label are translated in all 33 editions. Empty sections follow the existing dev-mode visibility rule. Theme memberships include ancestors for both articles and blogs; the home page lists root themes.

`persecution-of-hindus` is a separate root theme with its name and description translated into all 33 editions. The published Firuz Shah Tughlaq persecution article belongs to it in every edition. Relevant Ghazni review drafts carry the same theme without being published or translated; the parent series guide supplies their theme listing.


## Veer Savarkar personality draft, 19 November 2026

The new `veer-savarkar` profile has its name, date range, summary and portrait alt text authored in all 33 translation editions. All 576 required site strings remain complete. The detailed English timeline has **85 illustrated bubbles** and **32 numbered source records**, under `content/drafts/articles/veer-savarkar-life-story.md`. Review it at `/personality/veer-savarkar?dev=true&lang=en`.

The narrative, chapter dates, image descriptions and source notes await explicit English approval before translation or publication. They are excluded from normal and localized views and the offline extension; the translated catalogue entry and historical portrait are available independently. The existing 462 approved personality timeline translations remain unchanged. See the [Savarkar review notes](../drafts/savarkar-personality-review.md) for coverage and provenance.


## Indian Scriptures reader, 26 November 2026

The `/scriptures` library starts with the Bhagavad Gita. Its complete 18-chapter Sanskrit source and directly generated IAST transliteration are available independently of commentary. The selected source includes Arjuna’s opening question as 13.1 and therefore has 701 numbered verses; the edition note is localized and displayed in Sources. All 30 new library, reader, search and source-interface strings are directly authored in all 33 translation editions, bringing required site strings to 576. Original Sanskrit and its transliteration remain unchanged when the site language changes.

Following the user’s choice to complete English Chapters 2–18 before translating, all 18 chapters now have original English meanings and detailed explanations for all 701 numbered verses. The user explicitly approved the complete English text on 26 November 2026. The approved manuscripts are `content/articles/bhagavad-gita-chapter-01.md` through `bhagavad-gita-chapter-18.md`, moved unchanged from drafts and identified by `scriptureChapterFor` and `chapter`. At the user’s subsequent request, English is published independently at `/scriptures/bhagavad-gita/<chapter>?lang=en` in normal web and offline readers. Translated views retain the complete source text and localized preparation note until the translation gate passes. This is not a release of translated commentary.

The user approved the direct-explanation revision on 26 November 2026 and requested removal of the existing non-English Gita commentary. All 77 translation files were deleted; the revised English is the published source. Do not restart Gita commentary translation without a new request. Other translated articles, blogs and interface dictionaries remain unchanged.

For future requested Gita translations, use the same filename under each language’s `articles` directory. These inline chapter manuscripts are excluded from ordinary article listings. Preserve `scriptureChapterFor`, `chapter` and `textSourceHash`, translate title, excerpt, tags and the complete body, and set `sourceHash` from the approved English title, excerpt and trimmed body. Keep the numbered verse headings and citations unchanged; translate the two third-level headings and all associated prose. Localized publication requires every verse’s meaning and explanation, matching source links and citations, matching Sanskrit-source metadata, and all 33 valid translations. The generator rejects identical English copies and withdraws localized commentary assets when a required translation becomes stale. Approved English remains published independently.

See [source and authoring notes](../scriptures/README.md) and [the complete English review](../drafts/gita-reader-review.md). No translation API or browser translation service was used.

The Gita reading interface now uses flowing verse cards with previous/next arrows on their left and right edges, touch swipes, and a chapter/verse progress bar. Its four additional navigation strings are authored in all 33 translation editions (580 required site strings). Sanskrit, IAST and the English commentary text remain unchanged.

The Gita reader now has a direct verse grid and full-text verse search across all 18 chapters. The shared site search links to exact verses too. Search covers Devanagari, IAST (with or without diacritics), verse references and available commentary in the selected language; approved English commentary is searchable in normal English web and offline readers; unfinished translations remain gated. The four new search labels are authored in all 33 translation editions; the obsolete “Go to verse” label is no longer required, bringing the current interface gate to 583 strings.

## Gita commentary translation progress

After removal of the previous translations, the user explicitly requested translating the Gita into the other languages again. The source is the approved, published direct-explanation revision, not the superseded commentary. English remains unchanged. Codex authors the translations directly without translation APIs or browser translation services.

The inventory now contains every chapter in all 33 translation languages: 594 manuscripts and 23,133 verse meaning/explanation pairs. English and the original Sanskrit are unchanged. The active request is a complete semantic review across all 18 chapters and all 33 languages, with corrections wherever a translation changes the approved English intent or meaning.

The current structural audit checks all 594 files for source hashes, Sanskrit-source identifiers, verse order, localized section headings, paragraph coverage, citation markers and exact reference URLs. Two mixed-script headings were corrected: Malayalam 7.28 and Japanese 13.25. These integrity checks do not prove semantic fidelity.

A fresh full prose comparison has covered all 18 chapters in Filipino, Hindi, Bengali, Tamil, Telugu, Marathi, Urdu, Gujarati and Kannada: 162 manuscripts and 6,309 verse meaning/explanation pairs, including metadata, introductions, every Meaning and Explanation and all Sources. Corrections include reversed refuge direction, mistaken negation in 10.39, “embodied” rendered as “funny,” non-agency confused with inactivity, austerity confused with repentance, and lost qualifiers or commentator distinctions. Hindi corrections also restore the direction of hate in 9.29, nature’s dependence on Krishna without exhausting his being in 7.12, celibacy, faculties and sense functions, perseverance, danger versus fear, continued duration versus final outcome, and the differences between traditional interpretations. Bengali corrections restore negation and future-existence quantifiers, rice offerings, patience and resolve, non-agency, bodily aggregates, mental faculties, sexual continence, nourishing food, and precise comparisons and qualifiers. They also repair mixed-script words and preserve alternative traditional interpretations. Tamil corrections restore non-agency versus inactivity, conditioned nature, celibacy, perhaps qualifiers, non-exhaustive dependence, inward faculties, exclusive devotion, policy, the detachment/refuge sequence, departed spirits, food qualities, and the statement that faithless acts have no value. They preserve the differing traditional interpretations, the 35-verse Chapter 13 numbering, all four varnas’ stated duties, and the literal commands and outcomes. Telugu corrections restore faith rather than its absence, Krishna supporting beings rather than depending on them, conditioned nature, sexual continence, danger versus fear, physical versus mental functions, greater assurance rather than a greater quantity of attainment, and the correct agents and recipients of devotion and knowledge. The final Telugu chapters also restore likeness versus equality, heedlessness versus danger, sustaining resolve, impartiality, the sources of scents and plant sap, insatiable desire, giver/recipient roles, negation in 16.23 and 17.28, action causation, worldly duties, abiding state, and service and dearness comparisons. Marathi corrections restore agents and recipients, faintheartedness, contrast rather than contradiction, conditioned nature, celibacy, Brahma versus Brahman, worlds versus people, mental faculties, the one remembering in 10.17, and first creator as Krishna’s title. The final Marathi chapters also restore nature versus the knower, the one reality rather than one place, unwavering devotion, scent sources, literal hell and rebirth claims, food and bodily austerity, action causation and non-agency, perseverance, cattle tending, eligibility for Brahman, service comparisons, abiding state, fortune and right policy. Urdu corrections restore negation and agency, never-born and unmanifest distinctions, conditioned nature, inward faculties, possessiveness, vital breaths, knowledge of Krishna, and dependence that does not encompass his whole being. The final Urdu chapters also clarify syllables rather than letters, pervasion, divine rather than goddess wording, the first-creator title, repeated practice, Brahman versus Brahmins, experiencer versus experienced person, undivided versus indivisible, self-driven versus selfish undertakings, sustaining food, officiants as gift recipients, non-agency, exclusive refuge and the dearer-service comparison. All 18 Urdu and Gujarati chapters are now reviewed. Gujarati corrections restore the warning of punishment, faintheartedness and as-if smiling, action-fruit as motive rather than cause, danger rather than fear, no personal obligation rather than nothing to do, possessiveness versus possessions, action as Brahman, is versus has become, senses themselves rather than only senses, conditioned nature, and established versus becoming Brahman. Gujarati Chapters 6–11 additionally restore possessions, sexual continence, clarified understanding, essential likeness, perseverance, worlds rather than people, involuntary progress, knowledge of Krishna, non-exhaustive dependence, one-syllable Om, ancient versus eternal, sincerity versus purity, greater assurance rather than attaining more, recitation, procreation, disciplinary authority, and Krishna himself as first creator. They preserve the full ranked social list and commentator differences, cosmic destruction, both battlefield sides, explicit killing commands, every devotion condition and the differing forms in the vision sequence. Gujarati Chapters 12–18 additionally restore active effort, faculties and bodily constituents, patience and perseverance, “also” rather than “only” in 13.3, likeness, self-driven undertakings, knowing the whole, all food qualities, sexual continence, clarity of self-understanding, continuing duration, danger and security, the complete varna duties, cattle tending, freedom from action, possessiveness, whole-being refuge, the abiding state, service comparisons, fortune and right policy. All 18 Kannada chapters have also completed the full prose comparison.

Kannada corrections restore rice-ball offerings and the warning of punishment, undefeated rather than necessarily invincible, faintheartedness, unsought rather than unwanted battle, lasting rather than eternal dishonour, reward as motive, the direction of appropriation and bondage, tranquillity and clarity rather than cheerfulness, contemplation rather than feeling, danger rather than fear, prosperity, the embryo rather than womb, explicit vital breaths, one four-varna order, possessions versus possessiveness, conditioned nature, no-return, and established versus becoming Brahman. Kannada Chapters 6–11 additionally restore explicit sexual continence, mind and sense faculties, possessions and possessiveness, realised understanding, mutual sight, knowledge of Krishna, dependence that does not exhaust his whole being, unwavering mental direction, one-syllable Om, non-return, greater assurance rather than a greater quantity of attainment, procreation, household priests, disciplinary authority, and first creator as Krishna’s own title. They preserve the full ranked social list and commentator distinctions, cosmic destruction and killing commands, both battlefield sides, the distinct forms in the vision sequence, and all devotion conditions. Kannada Chapters 12–18 additionally restore repeated practice, explicit Krishna-directed devotion and refuge, sustaining resolve, mental faculties, favourable and unfavourable wombs, enduring rather than imperishable worldly tree, the experiencer, knowing the whole, non-injury, clarity of self-understanding, danger and security, cattle tending, freedom from action, the literal mechanism statement, the abiding state and service comparisons. Chapter 17 also restores the food qualities, sexual continence, giver and recipient roles, and the statement that faithless acts have no value. All 18 Kannada chapters are now reviewed. The remaining 432 manuscripts and 16,824 verse pairs across 24 language editions remain within the active review scope, starting with Malayalam Chapter 1. No translation API or browser translation service is used.

The 11.37 review and clarification now covers Filipino, Hindi, Bengali, Tamil, Telugu, Marathi, Urdu, Gujarati and Kannada: “the first creator” is a title of Krishna, not an additional being to whom he is compared. This coordination remains an explicit review focus for the other 24 editions.

The [fidelity review record](../../docs/gita-translation-fidelity-review.json) binds each completed prose comparison to SHA-256 fingerprints of the approved English and corrected manuscript. It records findings, pending coverage and validation separately. A passing build or completeness gate must not be reported as completion of the full meaning-and-intent review. The existing all-33-language chapter gate is unchanged.

### Historical checkpoints

The records below describe earlier stages and earlier thread scopes; the current status is the summary above.

The following summary records the earlier Chapters 1–6 checkpoint and its then-active scope; it is historical, not the current inventory.

The broader Gita translation project covers 18 chapters in 33 translation languages. The current goal is to complete every remaining Gita chapter in all 33 translation languages and independently verify and fix the other agent’s existing work, using parallel agents. Chapters 1–5 were already present in all 33 languages; the next unfinished chapter was Chapter 6. All 33 Chapter 6 manuscripts are now authored from the approved English, including the four missing editions (Urdu, Malayalam, Sinhala and Kashmiri). The English manuscripts and original Sanskrit remain unchanged.

| Chapters | Translation languages | Complete chapter files | Meaning/explanation pairs |
| --- | ---: | ---: | ---: |
| 1–5 | 33 | 165 | 7,689 |
| 6 | 33 | 33 | 1,551 |
| Total, 1–6 | 33 | 198 | 9,240 |

The manuscript audit covers every existing translation in Chapters 1–6, including files written by other agents: source hashes, chapter identifiers, verse order, complete paragraph coverage, citations and source URLs. Chapter 6 has also completed a full independent prose review against the approved English across all 33 languages. The user subsequently requested the same full prose review for Chapters 1–5; that additional review is in progress across all 165 earlier manuscripts. Corrections preserve the exact ritual-seat materials in 6.11, celibacy in 6.14, Shankara’s and Ramanuja’s different readings in 6.29 and 6.46, involuntary progress in 6.44, and repeated births in 6.45. Duplicate Sanskrit content and an empty Nepali section heading were repaired. No translation API or browser translation service was used.

The existing all-33-language chapter gate is unchanged. The expanded goal also covers Chapters 7–18. The current inventory has all 33 manuscripts in Chapters 7–10, 26 of 33 in Chapter 11, and no manuscripts yet in Chapters 12–18. These later files still require full independent prose review; structural validity alone does not establish fidelity. Urdu Chapter 11 has now been authored directly and validates. Do not present this inventory as completion or final release of the remaining chapters. Chapter 6 passes all 296 unit tests and translation checks, the full root build, exact manuscript-to-generated-asset comparisons in all 34 editions, and 136 actual scripture/search-service cases across language, normal/dev mode and web/offline packages. The complete offline ZIP was rebuilt. After the additional Chapters 1–5 prose review and corrections, the build and asset checks will run again.

At this 16-file checkpoint, `npm test` passed all 292 tests, `npm run check-translations` passed with the expected pending-commentary notices, and the full `npm run build` packaged the offline extension. All 752 translated verse pairs passed checks for paragraph coverage, localized section headings, source hashes, identifiers, citations and reference URLs. Inspection of generated source assets, the web build and the offline package confirmed all 701 Sanskrit/IAST verses, all 18 approved English commentary chapters, complete existing localized article/blog/search collections, the unpublished-commentary gate and offline draft isolation. Rendered English verse bodies still match the approved manuscripts; offline source URLs remain reference metadata with outbound source links disabled. Existing bundle/style budget warnings remain. No routing or extension-build code changed.

The separately requested verse-picker scrollbar spacing fix is committed as `0a4069b92` (shared CSS) and `c21845dcf` (matching deployment build). The compiled web and offline readers include `padding-inline-end: 1rem` and `scrollbar-gutter: stable` for the verse grid. The generated deployment changes were checked to contain only the padding rule and matching bundle references; no translation manuscripts were included in these commits. The local preview was restored on port 4201. Automated visual verification could not run because isolated Chrome launches timed out during display initialization.

The next direct-authorship batch adds complete Arabic, Japanese, Russian, Korean and Swahili versions of Chapter 1: 235 additional meaning/explanation pairs, bringing the total to 987. Review checks every paragraph against the approved source, distinguishes Bhishma from Bhima, retains both readings of 1.10, and preserves the unspecified duration of the punishment in 1.44. Korean review also corrects the rhetorical logic of 1.39 and the beneficiaries of the desired kingdom in 1.33. All 21 authored chapter files pass source-hash, metadata, paragraph-coverage, localized-heading, citation and reference-URL checks. No localized chapter has passed the all-33-language gate yet.

At this 21-file checkpoint, all 295 unit tests and `npm run check-translations` passed; the full `npm run build` completed and packaged the offline extension. Inspection of generated source, web and offline assets confirmed the approved English source hash, all 701 Sanskrit/IAST verses, all 18 published English commentary chapters, complete localized article/blog/search assets and the continued absence of unpublished localized Gita commentary. The offline package contains all 34 editions of released site content. Existing bundle/style budget warnings remain; no routing or extension-build code changed in this translation batch.

The following direct-authorship batch adds complete Turkish, Vietnamese, Filipino and Persian versions of Chapter 1, with 188 further meaning/explanation pairs. The 25 files now cover 1,175 verse pairs. Review preserves the beneficiaries of the hoped-for kingdom in 1.33, the distinction between Bhishma and Bhima, the two readings of 1.10 and the unspecified duration in 1.44. All introductions, source descriptions, translated tags and both sections of all 47 verses are present in every new file. No translation API or browser translation service was used; the approved English and the all-language release gate remain unchanged.

At the 25-file checkpoint, all 296 current unit tests and the translation checks passed, and the complete root build produced the website and offline extension ZIP. The detailed audit validates metadata, source hashes, verse order, paragraph coverage, localized headings, citations and source URLs across all 25 files. Generated source, web and offline assets retain all 701 Sanskrit/IAST verses and 18 approved English chapters; all 33 localized article/blog/search collections remain complete. No localized Gita chapter has cleared its 33-language gate yet. Eight Chapter 1 editions remain: Kannada, Malayalam, Sanskrit, Odia, Sinhala, Nepali, Thai and Kashmiri; Chapters 2–18 are still pending in all translation languages.

The next direct-authorship batch adds complete Kannada, Nepali, Sanskrit and Thai versions of Chapter 1, adding 188 meaning/explanation pairs for a total of 1,363. All four editions translate the introduction, metadata, all 47 verse pairs and the complete Sources section. Review preserves both interpretations of 1.10, the relatives for whose sake the kingdom was desired in 1.33, the rhetorical argument in 1.39, the direct claims about family dharma, varna, ancestors and hell, and the unspecified duration in 1.44. The Sanskrit commentary is a prose rendering of the approved English; the original Sanskrit scripture text remains unchanged. Chapter 1 still needs Malayalam, Odia, Sinhala and Kashmiri. Chapters 2–18 remain pending in all 33 translation languages.

At the 29-file checkpoint, all 296 unit tests and `npm run check-translations` passed; the full root `npm run build` completed and packaged the offline extension ZIP. The manuscript audit checked all 1,363 translated verse pairs for source hashes, metadata, verse order, localized section headings, paragraph coverage, citations and unchanged reference URLs. Inspection of generated source, web and offline assets confirmed all 701 Sanskrit/IAST verses, all 18 approved English chapters and complete article/blog/search collections in all 34 editions. The English manuscripts still match their approved committed text, unfinished localized Gita commentary remains absent, and the offline package retains source URLs only as reference metadata with draft commentary excluded. Existing bundle/style budget warnings remain. No routing or extension-packaging code changed.

The next direct-authorship batch completes Chapter 1 in Malayalam, Odia, Sinhala and Kashmiri, adding 188 meaning/explanation pairs for a total of 1,551. Every edition contains the full introduction, translated metadata, all 47 verse pairs and the complete Sources section. Review preserves Bhishma/Bhima, both readings of 1.10, the relatives for whose sake the kingdom was wanted in 1.33, the rhetorical argument in 1.39, the claims about family dharma, varna, ancestors and hell, and the unspecified duration in 1.44. All 33 Chapter 1 manuscripts pass the chapter validator and detailed paragraph/citation audit. The source Sanskrit and all 18 approved English manuscripts remain unchanged. Chapters 2–18 still require 561 translation files.

At the 33-file checkpoint, all 296 unit tests and `npm run check-translations` passed. The full root build completed and packaged the offline extension after a network-enabled rerun of the required Firestore refresh. Generated source, web and offline indices now list Chapter 1 in `commentaryChapters`; every localized chapter asset exactly matches its manuscript, including all 47 verse pairs. The audit also verified all 701 Sanskrit/IAST verses, all 18 approved English chapters and complete article/blog/search collections in all 34 editions. Checks using the actual scripture and search services passed 136 language/mode/package cases: localized chapter loading, exact verse links, verse search, normal/dev modes, offline assets, and no English fallback for untranslated chapters. The ZIP itself contains Chapter 1 in all 34 editions, excludes draft commentary and retains source URLs only as reference metadata. Existing bundle/style budget warnings remain. No routing or extension-build code changed. Chapter 1 is included in the generated web and offline builds; the overall translation task remains incomplete until Chapters 2–18 are translated and verified.

The next direct-authorship batch adds complete Hindi, French and German editions of Chapter 2, covering all 72 meanings and explanations in each edition: 216 additional verse pairs, bringing the total to 1,767. Each file includes the introduction, metadata and complete Sources section. Review preserves the distinction between the imperishable self and perishable bodies, Shankara’s and Ramanuja’s different readings of 2.12, the direct commands concerning kshatriya duty and battle, heaven and sin, all the instructions about action and inaction in 2.47, and the fuller discussions of restraint, devotion and steady wisdom. The three new files pass the chapter validator and paragraph/citation audit. Chapter 2 still needs the other 30 languages; Chapters 3–18 remain wholly pending.

At the 36-file checkpoint, all 296 unit tests and `npm run check-translations` passed, and the full root build completed after a network-enabled rerun of the required Firestore refresh. The detailed manuscript audit covers all 1,767 translated verse pairs and confirms source hashes, identifiers, metadata, localized headings, paragraph coverage, citations and source URLs. Generated source, web and offline assets retain all 701 Sanskrit/IAST verses, all 18 unchanged approved English chapters and Chapter 1 in all 33 translations. The new Chapter 2 manuscripts remain unpublished through the existing all-language gate. All 34 article/blog/search editions remain complete. The extension ZIP was separately inspected for these chapter gates, original verse coverage, the 72-verse English Chapter 2, disabled outbound source links and draft isolation. Existing bundle/style budget warnings remain; no routing or extension-build code changed.

The next direct-authorship batch adds complete Spanish, Chinese and Portuguese editions of Chapter 2, with 216 additional meaning/explanation pairs, bringing the total to 1,983. Each file includes all 72 verses, the introduction, translated metadata and the complete Sources section. Review retains the enduring self/body distinction, Shankara’s and Ramanuja’s differing readings of 2.12, the direct statements about kshatriya duty, battle, heaven and sin, the action/inaction instructions of 2.47, and the explanations of restraint, devotion, steady wisdom and karmic results. All six Chapter 2 files pass the chapter validator; the detailed audit covers all 39 manuscripts. Chapter 2 still needs 27 translation languages, and Chapters 3–18 remain pending in all languages.

At the 39-file checkpoint, all 296 unit tests and `npm run check-translations` passed, and the full root `npm run build` completed with the required Firestore refresh, website generation and offline-extension ZIP. The detailed manuscript audit checks all 1,983 verse pairs for metadata, source hashes, Sanskrit-source identifiers, localized section headings, verse order, paragraph coverage, citations and source URLs. Generated source, web and offline assets retain all 701 Sanskrit/IAST verses, all 18 unchanged approved English chapters, Chapter 1 in all 33 translations and the pending Chapter 2 gate. Article, blog and search collections remain complete in all 34 editions. The ZIP was separately inspected for original verse coverage, released chapters, the absence of unfinished localized Chapter 2 and draft commentary, and disabled outbound source links. Existing bundle/style budget warnings remain; no routing or extension-build code changed.

The next direct-authorship batch adds complete Italian, Indonesian and Malay editions of Chapter 2, with all 72 meaning/explanation pairs in each edition. This adds 216 pairs, bringing the Chapters 1–2 total to 2,199 across 42 files. Review preserves the self/body distinction, the two named interpretations in 2.12, duty and battle, heaven and sin, all action/inaction instructions in 2.47, and the longer discussions of restraint, devotion and steady wisdom. All nine Chapter 2 editions pass the chapter validator. The user subsequently set the endpoint of this goal at Chapter 2: finish its remaining 24 languages, then stop. Chapter 3 and later manuscripts written by other agents have not been edited here.

At this nine-language Chapter 2 checkpoint, all 296 unit tests and `npm run check-translations` passed, and the full root build produced the website and offline extension ZIP. The detailed manuscript audit covers only this thread’s Chapters 1–2 scope: all 42 files and 2,199 verse pairs pass metadata, source-hash, localized-heading, verse-order, paragraph-coverage, citation and source-URL checks. The generated source, web and offline assets retain all 701 Sanskrit/IAST verses, all 18 unchanged approved English chapters, localized Chapter 1 and the pending Chapter 2 gate. Other agents’ later chapters were checked only for compatibility with the existing build validation and presence of released assets. All 34 article/blog/search collections remain complete. The ZIP was separately checked for original verse coverage, released asset coverage, the Chapter 2 gate, disabled outbound source navigation and draft isolation. Existing bundle/style budget warnings remain; no routing or extension-build code was changed by this batch.
