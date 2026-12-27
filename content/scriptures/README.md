# Indian Scriptures source and authoring notes

## Word meanings

Open **Word meanings** below the transliteration in the regular reader to see the Devanagari, Roman spelling and English sense of each word. This section appears for passages with a complete set of individual meanings. The reader fetches the chapter's list the first time you open the section.

The website and Scripture Reminders share [the same per-passage glosses](../../scripture-reminders/README.md). The app also offers partial matches from its offline dictionary. Run `node scripts/scripture-progress.js` to check approved English readings, additional drafts, passages still to translate and passages that need individual meanings. The report counts entries with no Devanagari words separately. For abridged readings, list the passage numbers in `summaryVerses` and begin each affected Meaning with `**Summary.**`. These entries remain in the translation backlog. Remove the label and number when the full translation is ready.

## Source editions

The first work is the Bhagavad Gita. The library is intended to accommodate religious works, philosophy and nonreligious Indian classics. The initial reader supports Devanagari Sanskrit and IAST; additional original scripts need an appropriate transcription/transliteration path before they are added.

`bhagavad-gita.json` contains the complete classical Sanskrit source, its chapter and verse identifiers, source links and provenance. It imports only `chapter_number`, `verse_number` and `text` from the [gita/gita dataset](https://github.com/gita/gita/blob/c6fce39595445768876ddbb8d1268a9c935e1d2b/data/verse.json), pinned to revision `c6fce39595445768876ddbb8d1268a9c935e1d2b`. Its [Unlicense](https://github.com/gita/gita/blob/c6fce39595445768876ddbb8d1268a9c935e1d2b/LICENSE) is retained in `GITA-SOURCE-LICENSE.txt`. Modern upstream translations, word meanings and commentary are not redistributed.

The source records its upstream SHA-256 and each local correction. These include misplaced combining marks, a transcription error in 1.34, vocalic-r length errors, and the placement of Arjuna’s speaker label after Sanjaya’s introductory line in 1.21 and 1.28. The full-chapter review also corrected missing anusvaras and clipped word endings, spurious consonants in forms of śru (to hear), the omitted Om at 17.23, and the opening long vowel at 16.20, using the cited Sanskrit witnesses. Speaker labels are separated from verse text without changing speaker attribution. Logical Unicode ordering is restored for legacy pre-base i signs. The generator normalizes doubled single dandas and displays verse numerals in Devanagari; its IAST is computed from exactly that displayed text. It does not mix the source with a separate romanized edition.

This edition has 701 numbered verses, including Arjuna’s question at 13.1; Chapter 13 consequently has 35 verses. This convention is retained and explained in the reader’s Sources. Other editions omit or leave that opening question unnumbered. Do not silently shift verse numbers when comparing commentaries.

The small discovery catalogue is `src/app/data/scriptures.ts`. Library listings, navigation, site search and chapter fetching share it. Chapter bodies are emitted by `scripts/build-scriptures.js` as separate local JSON assets. A reader loads the index and chosen chapter, not the entire work.

## Vedic editions

The [Maitrāyaṇī Saṃhitā](https://sa.wikisource.org/wiki/कृष्णयजुर्वेदः/मैत्रायणीसंहिता) and [Śatapatha Brāhmaṇa](https://sa.wikisource.org/wiki/शतपथब्राह्मणम्) use the Sanskrit Wikisource transcriptions under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The reader keeps each book's original index entries first so their existing links and English notes stay attached. The newly transcribed passages follow in reading order. Their printed references identify the source sections independently of the reader's sequential IDs.

- The four Maitrāyaṇī books contain 54 index entries followed in their respective books by 654 readings from the 54 prapāṭhaka pages. Section 2.13 repeats the printed reference 2.13.5. Keep both passages distinct.
- The fourteen Śatapatha books contain 101 index entries and 7,621 readings. The import follows the numbered paragraphs where present. Some short brāhmaṇas have one reference for the whole text. The duplicate link to 4.4.5 is counted once. In 1.4.4 the numbered text is used for the passage also printed with accents.
- The import removes web navigation and editorial links, normalizes whitespace and converts reference digits to Devanagari. The source transcriptions still have uncertain readings and irregular numbers. These are reader entry counts, not a claim that the editions preserve every traditional verse.
- [Atharvaveda, Śaunaka recension](https://sa.wikisource.org/wiki/शौनकसंहिता_(सस्वरा)) book 11 previously occupied a single entry. Its 312 entries preserve the original characters and order apart from intervening whitespace. Double daṇḍas separate the metrical passages. The prose at 11.69–124 follows single daṇḍas and the source's bracketed subdivisions. Braced group numbers stay with the preceding text.

See the [translation tracker](../../docs/sanskrit-works-catalogue.md#english-translations-in-the-four-vedas) for the current English boundaries.

## Mahabharata

`mahabharata.json` adapts the [Sanskrit Wikisource Mahabharata](https://sa.wikisource.org/wiki/महाभारतम्) from the 1 December 2026 Sanskrit Wikisource pages-articles dump. Credit goes to Sanskrit Wikisource contributors under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The adaptation retains this license. Append each chapter’s `revision` value to `https://sa.wikisource.org/w/index.php?oldid=` to inspect the source and its contributors.

The 18 parvas contain 2,306 chapter texts in this import. The [work tracker](../../docs/sanskrit-works-catalogue.md#work-in-progress) records the next translation passage and the unresolved chapters. The snapshot lacks 8.99, 12.188, 12.190 and 12.227. Page 12.290 has no body. Pages 8.45, 8.78, 9.11 and 12.189 reproduce 8.31, 8.79, 9.10 and 12.191 respectively. Separate lettered supplement pages are outside the main sequence. No material from another recension has been substituted.

The transcription removes navigation, chapter summaries, source tables, footnotes and colophons, normalizes punctuation and spacing, and joins speaker labels to their passages. Bracketed ellipses mark damaged text. The source still contains transcription errors and inconsistent numbering. A passage can be a prose section or a verse. The visible reference gives the Wikisource parva and chapter followed by the reader’s sequential passage number. When the source row number differs, `sourceNumber` records it in the source JSON. Compare the Sanskrit itself when citing another edition.

Routes and progress records use a continuous chapter number. Keep these identifiers stable when filling gaps. The build groups up to 24 chapters per asset for search. Commentary manuscripts use the full visible reference, such as `## 1.1.15`. A partial English draft uses `draftThroughVerse` to mark its last consecutive passage. After editorial review and verification, move the English manuscript to `content/articles/` and change that field to `publishedThroughVerse`. Both forms require a meaning and an explanation for every passage from 1 through the stated limit. The original text remains visible beyond the limit. Remove the field once the chapter is complete.

To extend an approved excerpt, copy it to `content/drafts/articles/` with the same filename and use `draftThroughVerse` in that copy. The normal reader keeps the approved excerpt while English dev mode shows the longer draft. Localized releases must match the approved source range.

## Panchatantra

`panchatantra.json` combines the [Sanskrit Wikisource transcription](https://sa.wikisource.org/wiki/पञ्चतन्त्रम्) by Sanskrit Wikisource contributors, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Its `revisions` map records the 25 source pages in reading order. To inspect a revision, append its number to `https://sa.wikisource.org/w/index.php?oldid=`.

Chapter 1 contains the Kathāmukha. Chapters 2 through 6 contain the five tantras. The reader assigns sequential passage IDs to prose and verse together for navigation, bookmarks and search. Numbers printed in the Sanskrit belong to the transcription, including its gaps and repeated numbers. The adaptation removes wiki navigation, illustrations, editorial cross-references and markup, normalizes spacing and danda punctuation, and drops the repeated `पञ्च_` prefix from verse references. The transliteration follows the displayed Sanskrit.

## Raghuvamsa

`raghuvamsa.json` contains the 19 cantos of Kalidasa’s poem in 1,570 numbered verses. It adapts the [Sanskrit Wikisource text](https://sa.wikisource.org/wiki/रघुवंशम्) and the [edition with Mallinatha’s Sanjivini](https://sa.wikisource.org/wiki/रघुवंशम्_(सञ्जीविनीव्याख्यासमेतम्)) by Sanskrit Wikisource contributors under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The revision map pairs the two source pages for each canto. The second edition supplies readings for the poem. The commentary itself is excluded.

The reader follows the primary numbering, omits starred and lettered variants, collapses duplicate text in cantos 8 and 11 and prints 9.65 once. The comparison restores verses 4.52, 16.14 and 16.15, the exchanged endings of 1.90 and 1.91, and missing or repeated lines elsewhere. Spacing, punctuation, damaged characters and transcription errors have been corrected. IAST is derived from the displayed text.

The English translations of all six Panchatantra chapters and all nineteen Raghuvamsa cantos are under `content/articles/`. Read them at `/scriptures/panchatantra/1?lang=en` and `/scriptures/raghuvamsa/1?lang=en`. The [catalogue of further Sanskrit works](../../docs/sanskrit-works-catalogue.md) records possible additions and overlaps with current texts.

## Ramayana collection

The English translation of all 2,265 passages in Valmiki’s Bala Kanda, 1.1.1–1.77.29, appears in `valmiki-ramayana-chapter-01.md`. The reader treats an entire kanda as one chapter. The first fifty-seven sargas of Ayodhya Kanda, 2.1.1–2.57.34, appear in `valmiki-ramayana-chapter-02.md`. The final quarter of 2.12.104 (reader `2.567`) needs checking against another Sanskrit witness. Reader 2.688 repeats part of 2.676 with *rāmaḥ* in place of *rathaḥ*. The opening of reader 2.2212 is damaged where Sita boards the raft. Continue with 2.58.1, reader ID `2.2302`. Keep the Devanagari text’s printed sarga and verse numbers intact. In this source the answer to Trishanku at 1.57.1 (reader 1.1698) precedes his appeal at 1.58.21–22 (reader 1.1742–1.1743). The reading notes explain this reversal and preserve the source order.

All seven `ramcharitmanas-chapter-*.md` manuscripts cover the Awadhi text of Tulsidas in this collection. Each numbered passage can contain several lines or stanzas. The seven chapters contain 760, 664, 98, 61, 121, 273 and 270 passages respectively.

## English commentary workflow

English review manuscripts belong under `content/drafts/articles/`. All 18 original English manuscripts, `bhagavad-gita-chapter-01.md` through `bhagavad-gita-chapter-18.md`, covering all 701 numbered verses, were explicitly approved by the user on 26 November 2026 and moved unchanged into `content/articles/`. The user selected completing English Chapters 2–18 before translations, with parallel drafting followed by consistency review. The user subsequently requested publishing English to production independently of the unfinished translations. See [the complete review guide](../drafts/gita-reader-review.md). Frontmatter includes `title`, `excerpt`, `tags`, `scriptureChapterFor: bhagavad-gita`, numeric `chapter`, and a `textSourceHash` matching the source chapter. A change to the source text invalidates that association and requires review.

The direct-explanation revision was explicitly approved on 26 November 2026: 574 explanations and five softened meanings were revised, and the 18 approved manuscripts replaced the earlier English sources unchanged from their reviewed drafts. The user then requested deletion of the non-English Gita commentary translations; all 77 existing files were removed. Do not recreate Gita commentary translations unless requested. Other site editions and interface translations are unaffected. See [the revision record](../drafts/gita-explanation-style-review.md).

The user subsequently requested translations into the other languages again. All 18 approved English chapters now have manuscripts in all 33 translation languages: 594 chapter files covering 23,133 translated meaning/explanation pairs. The English manuscripts and original Sanskrit remain unchanged. The active request is to verify intent and meaning across every chapter and language, correcting mistranslations against the approved English. File presence and passing structural checks do not establish semantic fidelity. The current prose comparison has covered all 18 chapters in Filipino, Hindi, Bengali, Tamil and Telugu: 90 manuscripts and 3,505 verse meaning/explanation pairs. The other 28 languages remain in scope. See the [fingerprinted fidelity review record](../../docs/gita-translation-fidelity-review.json) and [translation progress](../translations/README.md#gita-commentary-translation-progress). Preserve the all-33-translations chapter gate while this review continues.

After the introduction, each second-level heading is an invariant verse reference such as `1.1`. Under it, use exactly two third-level sections in this order: Meaning, then Explanation. Their heading text can be translated; their order is the schema. Every verse in the chapter must appear exactly once, in order. Finish with a Sources section. External links belong only in that final section.

Explanations should stay close to the verse’s stated meaning, terms and argument. State claims about duty, battle, social rank, gods, sacrifice, purity, punishment, heaven, hell, rebirth and liberation directly. Do not add modern moral reassurance, defensive qualifications or psychological substitutes for literal doctrines. Preserve genuine ambiguity and identify sourced traditional interpretations accurately, checking the specific verse rather than inferring a commentator’s reading from a general school position. Review and verify substantive revisions against the original before publication.

English translations, revisions and word meanings are approved by default. Publish verified English manuscripts in `content/articles/` without waiting for user approval. Only translations into other languages require explicit user approval. Once authorized, author the complete text in `content/translations/<language>/articles/` using the same filename. Retain identifiers, `chapter`, `textSourceHash`, verse headings, citations and source URLs. Set `sourceHash` to SHA-256 of `JSON.stringify({title, excerpt, body: content.trim()})` from the approved English source. Translate all prose and metadata, including the two section headings.

Approved English commentary is published immediately in the English web reader. `englishCommentaryChapters` records its availability independently of `commentaryChapters`, which retains the existing gate requiring all 33 valid translations before localized commentary is released. Pending localized pages do not fetch or fall back to English explanations. Unfinished drafts can shadow the published English only in English web dev mode; publish a revision once it has been reviewed and verified.

Use `npm test`, `npm run check-translations` and the full root `npm run build`. Verify original text, IAST, chapter and verse navigation, language changes, draft isolation, and sources in the web reader.
