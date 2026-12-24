# Niousha Sadjadi — personal academic website

A responsive, single-page academic website for GitHub Pages. No build tools, Node, frameworks, or paid services required.

## Deploy on GitHub Pages

1. Create a public GitHub repository named **YOUR-GITHUB-USERNAME.github.io** (for example, `Niousha12.github.io` if using that account).
2. Upload **the contents of this folder** to the repository root (not the enclosing `niousha-website` folder). Commit the files.
3. In GitHub, open **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, branch **main**, folder **/(root)**, and save.
4. Visit `https://YOUR-GITHUB-USERNAME.github.io/`. Deployment can take a few minutes.

You can also test locally by opening `index.html` in a browser. For the most realistic local test, run `python3 -m http.server 8000` inside the website folder, then visit `http://localhost:8000`.

## Customize your website

- **Portrait:** add your photo as `assets/portrait.jpg`. The website automatically uses it instead of the placeholder. A portrait around 800×1000 pixels works well.
- **Bio:** edit the two paragraphs in `index.html` under `id="about"`.
- **Research interests:** edit `researchInterests` in `data.js`.
- **Links:** update `links` in `data.js`. Replace the Google Scholar and LinkedIn homepages with your actual profiles. Upload your CV as `assets/Niousha_Sadjadi_CV.pdf`.
- **Publications:** edit `publications` in `data.js`. Add full author lists, correct venue/citation information, URLs, and BibTeX. Each paper has `topics` used by the filter system, and `art` set to `dna`, `heatmap`, `protein`, or `network` for a small scientific illustration. Papers sort newest first.
- **Awards:** edit `awards` in `data.js`; add verified dates if desired.
- **Posters:** add preview images to `assets/` and PDFs to `posters/`, then update the `preview` and `pdf` fields in `data.js`. Poster cards open a dialog, with a PDF link when available.
- **Beyond research:** edit `beyondDescription` and `interests` in `data.js`. To remove the section entirely, delete the `<section id="beyond"...` section from `index.html` and its navigation link.
- **Colors:** adjust the CSS variables at the top of `style.css`. Both light and dark themes are supported, and the visitor's selection is remembered.

## Publication filtering

Visitors can select any number of topic chips. By default, matching **any** selected topic shows a paper. Switch the dropdown to **all selected topics** for stricter filtering. The search box matches title, authors, venue, descriptions, and topics. The BibTeX button copies citations for currently visible papers. Replace placeholder BibTeX entries with verified citations before sharing publicly.

## Important content checks before publishing

The website includes **starter text**, not a verified academic CV. The following are intentionally incomplete or illustrative:

- Full publication author lists and BibTeX metadata.
- The IsoAlign submission's final publication status.
- Exact poster titles, conference assignments, and files.
- Award dates.
- Google Scholar and LinkedIn profile URLs.
- The GitHub link to BarcodeBERT should be checked for the correct repository.
- The Beyond Research interests are examples, not claims about your hobbies.

Review these details before sharing your website.

## Accessibility & privacy

The site includes keyboard navigation, descriptive labels, responsive layout, reduced-motion support, semantic headings, and an accessible poster dialog. No analytics, cookies, external fonts, or third-party scripts are included. Theme preference is stored locally in your browser.
