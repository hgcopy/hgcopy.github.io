# Harley Green — Portfolio

A buildless, responsive portfolio for GitHub Pages. Includes Uprooted and seven original writing PDFs, a filterable writing collection, and individual PDF reader pages.

## Publish on GitHub Pages
1. Create your GitHub account at https://github.com/signup. Choose your own username and complete verification.
2. Create a **public** repository named `YOURUSERNAME.github.io`, substituting your exact GitHub username.
3. Upload the **contents** of this folder to the repository root, including the `pdfs` and `vendor` folders. Do not upload the ZIP itself or nest the website inside another folder.
4. Open the repository's **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, select **main** and **/(root)**, then save.
5. Wait for deployment to finish. Your site will be at `https://YOURUSERNAME.github.io/`.

All files in a public repository are public. The seven PDF samples and contact address are intended to appear on this portfolio. Keep private drafts and credentials out of the repository.

## Update your writing
- Add a PDF to `pdfs/` with a short, lowercase filename.
- Add its entry to `content.js`. Give it a unique id and use a category of `fiction`, `characters`, or `series`.
- Update the “All work” count in `index.html` and the no-JavaScript fallback list when adding/removing samples.
- No build step or dependencies are required. GitHub Pages republishes after changes are committed.

## Update your site
- `index.html`: home page copy and contact links.
- `styles.css`: colors, typography, and responsive layout.
- `content.js`: writing titles, categories, descriptions, and PDF paths.
- `reader.html` / `reader.js`: shared PDF reader.
- `site.js`: writing filters.
- The Uprooted illustration is decorative portfolio artwork, not an in-game screenshot.
- The bundled Mozilla PDF.js 6.5.438 reader provides page navigation, zoom, search, and text selection. Direct open and download buttons remain available. PDF.js is Apache-2.0 licensed; its license is in vendor/pdfjs/LICENSE. The viewer is customized with pdf-theme.css.
- All links to local files are relative, so the site also works under a GitHub project repository path.

## Local preview
From this folder, run a static HTTP server, to preview the PDF reader. Opening index.html directly also shows the home page, but the reader needs HTTP. No package installation is needed.

## Content
Writing PDFs were copied from Harley Green's Authory archive without modifying the originals. Uprooted remains hosted on itch.io. Fan work is identified in its labels; underlying third-party properties belong to their respective owners. No license to reuse Harley's writing is granted by publishing the source.
