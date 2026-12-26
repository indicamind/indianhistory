# Ashoka inscription collection

The [guide](../../articles/ashoka-edicts.md) and 39 inscription articles are approved and published in English. Each also has localized article files in the existing translation editions. [Laghman II](laghman-ii-notes.md) remains a set of research notes pending verification of the original text.

## Scope

- One article per distinct edict or associated inscription, not per site copy.
- Preserve the complete surviving text of the named edition, its source script
  facsimile or photograph, Roman transliteration, full English translation,
  explanation, and scholarly sources.
- Greek and Aramaic records with disputed Ashokan attribution must retain that
  uncertainty in all language editions.
- A guide article (`ashoka-edicts.md`) groups and links all child articles.

## Translation work

`scripts/build-ashoka-translations.js` assembles human-authored translations
from `content/ashoka-localizations/<language>.json`, retaining each English
article's metadata and source links and computing the required `sourceHash`.
The files it writes go to `content/translations/<language>/articles/`.
For example:

```sh
node scripts/build-ashoka-translations.js hi --slug=ashoka-major-rock-edict-1
```

Obtain approval before creating or changing translations into other languages. Write original translations from the source and preserve each article’s qualifications about disputed readings and authorship.

## Open source review

- Laghman II needs a verified line-by-line Roman transcription before an
  article can claim to show its complete surviving text. Its photograph and
  drawing are in [Falk 2006, pp. 249–250](https://doi.org/10.5281/zenodo.3403874),
  citing Davary and Humbach's 1974 edition. Falk also documents conflicting
  interpretations; the guide must not call it a certain royal edict.
- Verify each modern image's reuse terms before moving it into production.
- Recheck Greek and Aramaic letter readings against the editions named in
  the articles when revising them.

## Publication checks

Publish verified English updates by default. Run `npm run check-translations` and `npm run build`. Check the guide links to each inscription article and inspect the generated article, search and site assets for each updated edition.
