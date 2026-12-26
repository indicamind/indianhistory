# Temporary helper scripts

Create task-specific helper, research and verification scripts inside this repository, for example under `.codex-tmp/`, rather than `/tmp` or `/private/tmp`. Reuse them while completing the task, then delete the helper scripts and temporary inputs created for that task. Prefer running them in the normal workspace sandbox; request elevated permissions only when the operation itself requires them.

# English publication and translation approval

English content is approved by default, including existing drafts, new work, substantive revisions, articles, blogs, timelines, lessons, scripture translations into English, explanations and individual word meanings. Review and verify the work, then publish it in the normal English reader without asking for approval. Respect any explicit request to keep a particular item in draft.

Use `content/drafts/articles/` and `content/drafts/blogs/` for unfinished manuscripts. Move verified English work into `content/articles/` or `content/blogs/`. Set `englishOnly: true` on new standalone articles and blog posts that have no approved translations. Remove it when the localized editions are ready. Preserve published translations when revising existing English work.

Only translations into languages other than English require explicit user approval. Obtain it before creating, updating or publishing those translations. A request for specific translations authorizes that work. English approval alone does not authorize it. Preserve existing localized editions and their release checks.

Blog drafts are generated separately by `npm run build-content` and can be reviewed at `/blogs/<slug>?dev=true&lang=en`. A draft with the same slug as a published blog replaces it in English dev mode for review. Published and translated blog assets remain independent of drafts.

# Editorial tone and fidelity

Write articles, blog posts, and other reader-facing content in a direct, non-apologetic tone. Convey what the source text or author says and intends, without softening, sanitizing, excusing, or reframing it to accommodate modern sensibilities. Preserve the historical and textual context, factual qualifiers, and distinctions between the source's claims and the site's analysis. Apply the same fidelity and tone in every translation.

# Article and blog links

Keep readers on the website while they read an article or blog post. Do not put external links in the narrative, headings, images, or image captions. Collect external references in a clearly labelled Sources section at the end of the article or post. Use plain numbered citation markers in the narrative when needed to connect claims to those sources. Internal website links may remain in the body.

Keep image attribution visible beside each image as plain text, including the creator and license where applicable. Put the linked original image source, creator attribution, and license in an Image credits subsection of the final Sources section. Preserve required attribution and modification details. Apply this placement rule to English drafts, approved content, and every translation when creating or editing articles and blog posts.

# Article section navigation

Article pages replace plain tags with internal links to every section and subsection in which the article appears: timeline periods and their ancestors, empires and kingdoms and their parents, themes, personalities, and parent article guides where applicable. Keep this navigation derived from the shared section-listing rules and article metadata; do not hardcode a separate list of navigation links into article Markdown or templates.

Whenever adding, moving, renaming, or removing a personality, section, subsection, timeline period, theme, empire, kingdom, article, or article series, audit every existing article's memberships and resulting navigation links. Update all relevant `period`, `polity`, `themes`, `personalities`, and `relatedTo` references in the English source and every supported translation. Associate relevant existing articles with newly added sections and personalities. Check that ancestor links remain complete, labels are localized, and each destination exists and provides the expected article or series. Verify links in both directions, from article to section and from section to article, in normal and dev modes. Review the generated localized article and search assets after rebuilding.

# Article recommendations

Separate the two shared “More books” recommendations into individual placements within the article body: one in the first half, near one-third of the prose, and the other in the second half, near two-thirds. Place each between complete content blocks, with article text between the recommendations. This applies to existing and future articles in every language. Keep the placement in the shared renderer and content build; do not hardcode book cards or placement markers into article Markdown. Keep figures, tables, and lists whole, and keep headings attached to their following content. For very short content with too few safe internal boundaries, use the available boundaries and then the end of the article without splitting a block.

# Translation requirement

The site supports English (`en`) and these translation languages: `hi`, `bn`, `ta`, `te`, `mr`, `ur`, `gu`, `kn`, `ml`, `pa`, `or` (Odia), `sa` (Sanskrit), `ne` (Nepali), `si` (Sinhala), `es`, `fr`, `de`, `pt`, `ru`, `ar`, `fa` (Persian), `zh`, `ja`, `th`, `id` (Indonesian), `ks` (Kashmiri).

The user has also requested Korean (`ko`), Vietnamese (`vi`), Turkish (`tr`), Italian (`it`), Malay (`ms`), Swahili (`sw`), and Filipino (`fil`, based on Tagalog). These editions are being prepared under the same translation requirements. Keep them behind the existing completeness gate until all required translations pass; configuration and starter translation files do not constitute a release. See `content/translations/README.md` for their current progress.

When translations are approved, translate the complete English text into the authorized languages. Include navigation, page labels, period and theme descriptions, alt text, and search copy within the approved scope. Leave book titles and book descriptions in their published language. Translate the surrounding book interface. English is the source language for localized editions. Keep slugs, dates, ISBNs, source links, HTML attributes, and factual qualifiers intact. Preserve the historical claim. Review important dates, names, uncertainty statements, and citations in each translation.

For an article or blog post, add a Markdown file under `content/translations/<language>/articles/` or `content/translations/<language>/blogs/` with the same filename as the English source. Translate the `title`, `excerpt`, `tags`, body, and image alt text. Set `sourceHash` to the SHA-256 value of `JSON.stringify({title, excerpt, body: content.trim()})` from the English Markdown frontmatter and body. Keep the English source file's metadata identifiers and links. Put interface and history-data translations in `content/translations/<language>/site.json`, keyed by the exact English string. Run `npm run check-translations` and `npm run build`; inspect the generated localized article, blog, and search assets. A language remains incomplete until these checks pass; do not describe it as fully released while it still shows English fallback.

Always write original translations directly from the source text, including for scriptures. Codex must author and review each translation. Do not copy, adapt, or import existing translations, including public-domain editions. Do not use translation APIs or browser translation services.
