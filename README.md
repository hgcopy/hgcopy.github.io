# Harley Green — Portfolio

Website: https://hgcopy.github.io/

A responsive portfolio featuring Uprooted, seven writing PDFs, category filters, and a bundled PDF reader.

## Updating the site

Edit files in this repository and commit changes to main. GitHub Pages publishes from main / (root); no build tools or paid hosting are needed.

- `index.html`: homepage text, game feature, and contact links.
- `styles.css`: colors, typography, and mobile layout.
- `content.js`: writing titles, descriptions, categories, and PDF filenames.
- `pdfs/`: original writing samples.
- `reader.html` and `reader.js`: PDF reading pages.
- `site.js`: writing filters.
- `pdf-theme.css`: portfolio theme for the bundled reader.

To add a sample, upload its PDF to pdfs/, add an entry with a unique id in content.js, and update the All work count and no-JavaScript links in index.html. Categories are fiction, characters, and series.

## Publishing

Settings → Pages should remain set to Deploy from a branch, main, / (root). Check Actions for deployment progress after a change.

The ZIP is a backup of the initial site. The one-time setup workflow extracted it into editable files; it does not overwrite existing source files. Make future edits to the individual files, not the ZIP.

## Reader and credits

Mozilla PDF.js 6.5.438 is bundled under vendor/pdfjs with its Apache-2.0 license. The customized reader provides search, zoom, page navigation, and text selection. Direct PDF open/download buttons are also available.

Uprooted remains hosted on itch.io. Its portfolio artwork is decorative, not an in-game screenshot. The seven PDFs are unmodified copies of Harley Green’s writing samples. Fan work is identified in its labels; underlying third-party properties belong to their owners. Publishing this repository does not grant a license to reuse Harley’s writing.

For a local preview, serve the repository with a static HTTP server. The PDF reader requires HTTP rather than opening files directly.
