# Madison Barrier — Portfolio

Live portfolio: https://madison-barrier-portfolio.workspace-769286.chatgpt.site/

GitHub Pages mirror: https://barriermadison1-ui.github.io/madison-barrier-portfolio/

This repository mirrors the current portfolio design and content. Pushes to `main` publish the GitHub Pages mirror automatically. The original ChatGPT Site keeps its existing address and is published through Sites.

## Edit and preview

Edit `home.html`, `build.mjs`, and `pages.mjs`; final visual and responsive rules live in `dist/painterly.css`. Generate root-hosted pages with `node pages.mjs`, then preview `dist/` with a static server. `node scripts/check-links.mjs` verifies internal links, section anchors, CSS resources, and duplicate IDs.

For GitHub Pages run `GITHUB_REPOSITORY=barriermadison1-ui/madison-barrier-portfolio node build-pages.mjs`. This generates the HTML with the project base path. CSS assets use relative paths so fonts and imagery work at both addresses. Validate that output with `SITE_BASE_PATH=/madison-barrier-portfolio node scripts/check-links.mjs`.

Navigation, native disclosures, manual galleries, and media controls work with keyboard input. Galleries also support arrow keys, Home/End, and touch swipes. Motion respects reduced-motion preferences. The layout uses equal responsive gutters, a compact card layout for tablets and laptops, and a non-sticky primary header on short landscape screens.

## Content and images

Portfolio text and assets belong to Madison Barrier or come from materials supplied for this portfolio. Preserve font licenses and photographer credits. Linked Google Drive documents retain their existing permissions. This repository does not grant permission to reuse portfolio photographs or documents.
