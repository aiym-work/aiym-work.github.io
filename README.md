# Aiym Kairoldina — Portfolio

A lightweight, responsive personal portfolio for GitHub Pages. The site uses plain HTML, CSS, and a small SVG favicon; it has no package dependencies or local build step.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8002
```

Open <http://localhost:8002> and stop the server with `Ctrl+C` when finished.

## Deploy with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the static site whenever a change is pushed to `main`. It prepares the HTML, stylesheet, and favicon assets, then publishes them with GitHub Pages. The workflow also enables Pages with GitHub Actions as its source when needed.

After the first successful run, the site is available at <https://aiym-work.github.io/>. Check the **Actions** tab to see the deployment status.

## Files

- `index.html` — portfolio content, section order, and the inline compass and map vector motifs.
- `styles.css` — layout, responsive rules, gingham background, lace frame, colors, and CSS decorative details.
- `scripts/lace-rails.js` — keeps the vertical lace rails the same height as the content panel.
- `assets/flower.svg` — flower favicon.
- `assets/lace-rail.webp` — transparent WebP copy used on the side rails.
- `vecteezy_delicate-white-lace-ribbon-trim-with-scalloped-floral_87239088.png` — original lace image, kept unchanged.
- `.github/workflows/pages.yml` — GitHub Pages build and deployment workflow.

## Personalize the site

- **Gingham pattern:** change `--gingham-blue`, `--gingham-check`, and `--fabric-thread` near the top of `styles.css`. The repeating gradients make the checks; `body::before` adds the woven grain.
- **Side lace:** adjust `--lace-band-size` in `.lace-frame`. The site uses a display-sized WebP copy; the original PNG remains unchanged.
- **Colors:** edit the custom properties in the `:root` block at the start of `styles.css`.
- **Decorative details:** change `.ornament-star`, the `.compass` and `.map-visual` SVG markup in `index.html`, or `assets/flower.svg`.
- **Content and contact:** edit the matching sections in `index.html`. Keep project descriptions aligned with the confirmed CV and change the contact email there if needed.

The site uses selected CV details. It does not include a phone number or the source CV file.
