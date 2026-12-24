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
- **Links:** update `links` in `data.js`. To update your resume, replace `assets/Niousha_Sadjadi_Resume.pdf`.
- **Publications:** edit `publications` in `data.js`. Add full author lists, correct venue/citation information, URLs, and BibTeX. Each paper has `topics` used by the filter system, and `art` set to `dna`, `heatmap`, `protein`, or `network` for a small scientific illustration. To show your own picture instead, add `image` with its path, such as `assets/papers/barcodebert.png`. Papers sort newest first.
- **Awards:** edit `awards` in `data.js`; add verified dates if desired.
- **Posters:** add preview images to `assets/` and PDFs to `posters/`, then update the `preview` and `pdf` fields in `data.js`. A title becomes clickable once it has a preview or PDF. Set `type` to `Poster` or `Invited talk`.
- **Beyond research:** edit `beyondDescription` and `interests` in `data.js`. To remove the section entirely, delete the `<section id="beyond"...` section from `index.html` and its navigation link.
- **Colors:** adjust the CSS variables at the top of `style.css`. Both light and dark themes are supported, and the visitor's selection is remembered.

## Publication filtering

Visitors can select any number of topic chips. By default, matching **any** selected topic shows a paper. Switch the dropdown to **all selected topics** for stricter filtering. The search box matches title, authors, venue, descriptions, and topics. The BibTeX button copies citations for currently visible papers.

## Still to add

- Portrait photo (`assets/portrait.jpg`).
- Poster images or PDFs (`preview` and `pdf` in `data.js`).
- KmeX's full author list, and the status of IsoAlign and KmeX once published.

## Accessibility & privacy

The site includes keyboard navigation, descriptive labels, responsive layout, reduced-motion support, semantic headings, and an accessible poster dialog. No analytics, cookies, external fonts, or third-party scripts are included. Theme preference is stored locally in your browser.
