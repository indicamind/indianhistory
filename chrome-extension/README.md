# Offline India History reader

The toolbar icon opens the bundled reader in a tab. Installation does not open a page, and Chrome's normal new-tab page is preserved.

`npm run build` builds the website and then builds and packages this extension in its root lifecycle. `npm run build:offline` can also build the published reader independently. It generates content from approved sources in `chrome-extension/.build/generated`; unfinished private drafts are not read or bundled. The ordinary `npm run build-content` review build continues to validate and generate drafts.

Outputs:

- `chrome-extension/dist/india-history-new-tab/` — unpacked extension.
- `chrome-extension/dist/india-history-new-tab.zip` — distributable package.
- `offline-inventory.json` inside the extension — edition, article, blog, chapter, and image audit results.

To install locally, open `chrome://extensions`, enable Developer mode, choose **Load unpacked**, and select the unpacked output directory. Click the extension's toolbar icon to read. Book and source URLs remain reference metadata; the offline reader disables outbound navigation.

The extension uses a separate Angular entry point with hash routing in `newtab.html`. It bundles published articles, blogs, search indices, scripture texts and approved commentaries, book metadata, images, and released locale data. The same course publication gate applies: unapproved Sanskrit lessons are excluded, and incomplete course translations do not fall back to English.

The entry point contains no ads or remote fonts. Build replacements exclude backend SDKs and endpoints. The manifest has no host permissions, no new-tab override, and a policy limiting resource loading to the extension and local data images. The package audit rejects missing stories, search entries, chapters, and referenced images, as well as private draft assets and remote resource references.

## Verification record — 22 December 2026

An isolated Chrome for Testing 159 profile loaded the unpacked extension. The browser's extension action API triggered the actual toolbar action. Installation opened no reader tab; a normal Chrome new tab remained normal. With the browser context's network disabled, the installed reader passed:

- Article reading, language switching, and image loading in all 35 released editions.
- Search and navigation from results, both published blogs, and Bhagavad Gītā chapter/verse navigation.
- Reference URL retention with outbound links disabled, and exclusion of English course drafts even when dev mode was requested.
- Zero HTTP(S) requests, zero failed resource requests, and zero page errors.

The final build was installed and checked again across all 35 editions. A further English/Hindi/Arabic check verified a nested verse-fragment destination in the visible viewport and confirmed that clicking a disabled reference opened no page or tab. The ZIP's complete compressed-data integrity check passed.

The complete package audit covered 176 scripture works, 687 chapters, and 667 referenced local images. The automated tests cover package failures, source/search completeness, draft isolation, and the toolbar's event-only behavior. Repeat the installed-browser verification whenever this build or routing changes.

The separate full website build remains subject to validation of its private review inputs. At this milestone the pre-existing Dhanurveda commentary draft covered 240 of 455 verses and had no Sources section, preventing the normal review-content build; it was preserved. An independently passing offline package does not claim that the full website build passed.
