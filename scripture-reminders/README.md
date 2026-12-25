# Scripture Reminders

This macOS menu-bar app reads the scriptures in this repository. It shows a floating, scrollable panel and works offline. It needs Node.js, the project dependencies installed with `npm ci`, and the Apple Command Line Tools with Swift. It does not install a login item or require notification permissions.

## Start reading

1. Double-click **Run Scripture Reminders.command** in the project root or run `npm run reminders`. Leave the Terminal window open. The first launch compiles the app and prepares the library.
2. Search by name or select a scripture from the menu. Select a chapter and enter a verse number. The numbering matches the site's reader. **Resume** restores that book's saved place. **Beginning** selects its first passage.
3. Set the text size, reminder interval (1–240 minutes) and quiet hours. **Save and read** becomes available when you change a setting or reading position. The **Back** arrow discards edits and returns to the passage you were viewing. On first launch, use **Back** to read with the defaults. When paused, you can still read manually.
4. Open the book icon in the menu bar to read now, change settings, pause, resume or quit.

The original text is always visible. Transliteration, English translation, word meanings and explanations can each be enabled separately. The settings show how many entries in the selected chapter have English. Untranslated passages retain their place in the sequence.

**Word meanings** is on by default. It shows English glosses in reading order, even for passages without a full translation. **Words matched** counts written forms found in the offline glossary. Some joined forms expand into several rows. Coverage is partial, and a word may have several possible senses. Enable **Transliteration** to see each matched word in Roman script.

| Control | Effect |
| --- | --- |
| Timer | Open the minutes dropdown and choose a common interval or use the ranges for any value from 1 to 240 minutes. Changes save immediately. The countdown starts when you select Done or × and waits while the panel is open or minimized. Snooze overrides the interval once. |
| ← and → | Click the reading panel or choose **Read now** to give it keyboard focus. Move one passage at a time. Reviewing earlier passages keeps your bookmark. Pressing → at the pending passage marks it read, like **Next**. |
| A− and A+ | Adjust reading text from 14 to 36 points. The number between the buttons shows the current size. Changes save immediately and apply across books. |
| Next | Mark the current passage read and open the next one immediately. |
| Done or × | Mark the current passage read and wait for the next interval. Closing settings leaves progress untouched. |
| Previous | Review earlier passages without moving the saved position. Return goes back to the pending passage. Closing a review leaves that passage pending. |
| Snooze | Show the same pending passage after 5, 10, 15, 30 or 60 active minutes. |
| Repeat book | Restart at the beginning after the final passage. With repeat disabled, reminders stop at the end of the book. |

Drag an edge or corner to resize the panel. To move it, drag an empty space such as the gap between the title and the buttons. The pointer changes to an open hand over a movable area. Drag directly over the passage to select text. Scroll with the trackpad or mouse wheel.

On macOS 14 and later you can also drag beside the book and chapter titles, after the end of a line, between passage sections, and between the word and meaning columns. These spaces follow the text as you scroll or resize the panel.

Click **−** to minimize the panel to a floating rectangle. Drag the empty space between the title and the expand button to move it. Click the diagonal arrows to restore the panel to its previous size at the new location. Minimizing keeps the passage open and pauses the reminder countdown. It also preserves unsaved settings.

The timer waits while a panel is open and pauses during quiet hours, screen lock, sleep or a user switch. Quiet hours use local time and can cross midnight. Locking the screen hides a pending passage without marking it read. The app keeps one reading session active per macOS user.

## Data and updates

`word-meanings.json` contains original English glosses for Sanskrit and a separate table for the Awadhi Ramcharitmanas, including its Sanskrit invocations. Enter a written form without Vedic accents and provide either its meaning or an ordered array of forms with their own meanings. The reader skips unknown forms.

The launcher discovers every book in `content/scriptures` and reads names and search aliases from `src/app/data/scriptures.ts`. It uses the site's chapter parser, transliteration and published commentary compiler. Only English in `content/articles` is included. An excerpt ends at its published boundary. The text sources, credits and licenses are recorded in each scripture JSON file.

Quit and relaunch after adding scriptures or publishing translations. The library refreshes automatically. No separate book list, data export, server or website build is needed. A change to a saved Sanskrit chapter prompts you to choose your place again. Translation-only changes leave the bookmark intact.

Progress and settings are saved in `~/Library/Application Support/IndiaHistory/ScriptureReminders/reading.json`. The local executable and library cache live in `~/Library/Caches/IndiaHistory/ScriptureReminders/`. The app uses no other reader's data, settings or progress.

## Verify

Run `npm run reminders -- --check` to compile the app and read every chapter without opening the panel or updating progress. Run `npm test` to check scripture discovery, translation boundaries and localized controls. To test Swift navigation and timing separately, compile `Reading.swift` and `Tests.swift` together with `swiftc` and run the resulting executable.
