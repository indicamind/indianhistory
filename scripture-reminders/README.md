# Scripture Reminders

This macOS menu-bar app reads the scriptures in this repository. It shows a floating panel and works offline. It needs Node.js, the project dependencies installed with `npm ci`, and the Apple Command Line Tools with Swift. It does not install a login item or require notification permissions.

## Start reading

1. Double-click **Run Scripture Reminders.command** in the project root or run `npm run reminders`. Leave the Terminal window open. The first launch compiles the app and prepares the library.
2. Search by name or select a scripture from the menu. Select a chapter and enter a verse number. The numbering matches the site's reader. **Resume** restores that book's saved place. **Beginning** selects its first passage.
3. Set the text size, reminder interval (1–240 minutes) and quiet hours. **Save and read** becomes available when you change a setting or reading position. The **Back** arrow discards edits and returns to the passage you were viewing. On first launch, use **Back** to read with the defaults. When paused, you can still read manually.
4. Open the book icon in the menu bar to read now, change settings, pause, resume or quit.

The original text is always visible. Transliteration, English translation, word meanings and explanations can each be enabled separately. The settings show how many entries in the selected chapter have English. Untranslated passages retain their place in the sequence.

**Word meanings** is on by default. It shows English meanings in reading order, even for passages without a full translation. **Words matched** counts written forms, including repetitions. A joined form can expand into several rows, so you may see more rows than the count. Enable **Transliteration** to see each matched word in Roman script.

Passage-specific meanings cover the Bhagavad Gita, all seven books of the Valmiki Ramayana, Mahabharata 1.1.1–12.234.119, Raghuvamsa 1.1–2.75, Panchatantra 1.1–2.60, all ten books of the Rigveda, the Aitareya Aranyaka, all seven chapters of the Taittiriya Aranyaka including the third praśna at 2.28, all eight chapters of the Aitareya Brahmana, all 30 chapters of the Kaushitaki Brahmana, the Shadvimsha and Samavidhana Brahmanas, all twelve chapters of the Samaveda Samhita, all 25 chapters of the Panchavimsha Brahmana, all seven books of the Taittiriya Samhita, all three books of the Taittiriya Brahmana, all 40 chapters of the Shukla Yajurveda Samhita, all 40 sections of the Kathaka Samhita, all four books of the Maitrayani Samhita, all fourteen books of the Shatapatha Brahmana including their indexes, all 20 books of the Atharvaveda, both chapters of the Gopatha Brahmana including its 245 restored quotations, all seven books of the Ramcharitmanas, Ashtadhyayi Books 1–8, Vedanga Jyotisha, Aryabhattiyam chapter 3 and all three chapters of the Taittiriya Upanishad in the reader’s numbering (2.43 contains only a numeral). They also cover the Sanskrit passages in sixty-seven Upanishads (Advayataraka, Aitareya, Akshi, Amritabindu, Amritanada, Arsheya, Aruneya, Atharvashikha, Atharvashiras, Atma, Atmabodha, Bahvricha, Bashkala Mantra, Bhava, Bhikshuka, Brahmabindu, Brihadaranyaka, Cakshusha, Chandogya, Dakshinamurti, Devi, Ekakshara, Ganapati Atharvashirsha, Garbha, Hamsa, Hayagriva, Ishavasya, Jabala (Samaveda), Jabala (Yajurveda), Kaivalya, Kalagnirudra, Kalisantarana, Katha, Katharudra, Kaula, Kaushitaki, Kena, Krishna, Kshurika, Kundika, Mahavakya, Maitrayani, Mandukya, Mantrika, Mundaka, Nadabindu, Narayana Uttaratapini, Nirukta, Nirvana, Panchabrahma, Paramahamsa, Pinda, Pranava, Prashna, Rudrahridaya, Rudrakshajabala, Sarvasara, Saubhagyalakshmi, Savitri, Shariraka, Shvetashvatara, Skanda, Tripura, Tripuratapini, Turiyatita, Vajrasuci and Vasudeva).

Selected passages in the Chandas Shastra, Harivamsha Purana, Nirukta, Ramarahasya and Yogashikha Upanishads also have individual meanings. Run `node scripts/scripture-progress.js` from the project root for current totals and the first missing passage in each work.

Word meanings also cover the indexes and source notes available here for the Arthashastra and the Bhavishya, Brahmavaivarta, Devi Bhagavata, Padma, Shiva, Vayu and Vishnudharmottara Puranas. The chapters listed in these indexes still need to be added. Entries consisting entirely of numerals have no words to display.

Elsewhere the reader looks up each written form in a shared offline glossary. That coverage is partial. The glossary can show several senses and skips forms it does not recognize.

| Control | Effect |
| --- | --- |
| Timer | Open the minutes dropdown and choose a common interval or use the ranges for any value from 1 to 240 minutes. Changes save immediately. The countdown starts when you select Done or × and waits while the panel is open or minimized. Snooze overrides the interval once. |
| ← and → | Click the reading panel or choose **Read now** to give it keyboard focus. The arrows work like **Previous** and **Next**, updating your bookmark one passage at a time. |
| A− and A+ | Adjust reading text from 14 to 36 points. The number between the buttons shows the current size. Changes save immediately and apply across books. |
| Next | Mark the current passage read and open the next one immediately. |
| Done or × | Mark the current passage read and wait for the next interval. Closing settings leaves progress untouched. |
| Previous | Move the bookmark back one passage. If you go back to 1.22 and choose **Done** or ×, the next reminder shows 1.23. **Snooze** keeps you at 1.22. |
| Snooze | Show the same pending passage after 5, 10, 15, 30 or 60 active minutes. |
| Repeat book | Restart at the beginning after the final passage. With repeat disabled, reminders stop at the end of the book. |

On the reading screen, only the word list scrolls. The passage, word list heading, match count and controls stay in place. For a long passage, use the up and down chevrons below the text to turn pages within that passage. Turning a page leaves your bookmark and the position in the word list unchanged.

Drag an edge or corner to resize the panel. To move it, drag an empty space such as the gap between the title and the buttons. The pointer changes to an open hand over a movable area. Drag directly over the passage to select text.

On macOS 14 and later you can also drag beside the book and chapter titles, after the end of a line, between passage sections, and between the word and meaning columns. These spaces follow the text as you scroll or resize the panel.

Click **−** to minimize the panel to a floating rectangle. Drag the book icon, title, verse number or empty space to move it. Click the diagonal arrows to restore the panel to its previous size at the new location. Minimizing keeps the passage open and pauses the reminder countdown. It also preserves unsaved settings.

The timer waits while a panel is open and pauses during quiet hours, screen lock, sleep or a user switch. Quiet hours use local time and can cross midnight. Locking the screen hides a pending passage without marking it read. The app keeps one reading session active per macOS user.

## Data and updates

Add original English meanings directly from the source in `glosses/<scripture-slug>.json`. Use the reader's verse ID and one ordered pair per written form. Keep repeated forms separate so their meanings can differ. Use nested pairs for joined words. For example, this entry shows how to enter two written forms that represent three words.

```json
{
  "1.1": [["अग्निमीळे", [["अग्निम्", "Agni"], ["ईळे", "I praise"]]], ["पुरोहितं", "the presiding priest"]]
}
```

The example is a fragment. Include every form of the actual passage. The library builder strips Vedic accents, accented numerals within words and invisible joiners before checking spelling, order, count and nonempty meanings. It rejects unknown verse IDs. These entries take precedence over the shared glossary and are independent of verse translations.

`word-meanings.json` contains original English glosses for Sanskrit and a separate table for the Awadhi Ramcharitmanas, including its Sanskrit invocations. Enter a written form without Vedic accents and provide either its meaning or an ordered array of forms with their own meanings. For Sanskrit, the reader also recognizes alternate spellings with final म् and ं for single entries. An explicit spelling always takes precedence.

The launcher discovers every book in `content/scriptures` and reads names and search aliases from `src/app/data/scriptures.ts`. It uses the site's chapter parser, transliteration and published commentary compiler. Only English in `content/articles` is included. An excerpt ends at its published boundary. The text sources, credits and licenses are recorded in each scripture JSON file.

Quit and relaunch after adding scriptures or publishing translations. The library refreshes automatically. No separate book list, data export, server or website build is needed. A change to a saved Sanskrit chapter prompts you to choose your place again. Translation-only changes leave the bookmark intact.

Progress and settings are saved in `~/Library/Application Support/IndiaHistory/ScriptureReminders/reading.json`. The local executable and library cache live in `~/Library/Caches/IndiaHistory/ScriptureReminders/`. The app uses no other reader's data, settings or progress.

## Verify

Use `npm run reminders -- --check --coverage` for a breakdown by scripture, including the first passage with missing word meanings in each book.

Run `npm run reminders -- --check` to compile the app and read every chapter without opening the panel or updating progress. It reports matched written forms, passages with every form matched and the subset with passage-specific meanings. Passages without Devanagari words do not count as fully matched. Run `npm test` to check coverage, scripture discovery, translation boundaries and localized controls. To test Swift navigation and timing separately, compile `Reading.swift` and `Tests.swift` together with `swiftc` and run the resulting executable.
