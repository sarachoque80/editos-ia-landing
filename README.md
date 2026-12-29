# EditOS IA landing page

Static sales page (HTML, CSS and a small script). No build step and no dependencies.

- `index.html`: all the copy and sections
- `styles.css`: colours, fonts and layout
- `script.js`: sample videos, header button and the mobile buy bar
- `assets/`: images, icons, fonts and sample videos

## Common changes

- **Checkout link**: search for `pay.hotmart.com` in `index.html` and replace every match.
- **Price**: search for `$37` in `index.html`.
- **Sales video**: add it inside the hero in `index.html`, under the paragraph with class `lead`.
- **Testimonials**: only real buyers, with their permission. They go in the section marked `data-slot="testimonios"`.

## Preview

Open `index.html` in a browser, or run `python -m http.server` in this folder.
