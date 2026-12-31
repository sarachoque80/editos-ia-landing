# EditOS IA landing page

Static sales page (HTML, CSS and a small script). No build step and no dependencies.

- `index.html`: all the copy and sections (the long-form page)
- `styles.css`: colours, fonts and layout
- `landing.css`: extra pieces (testimonials, video strip)
- `script.js`: countdown, sample videos and the mobile buy bar
- `landing.js`: the moving video strip (its videos are listed twice so it can loop: change both copies)
- `assets/`: images, icons, fonts and sample videos

## Common changes

- **Checkout link**: search for `pay.hotmart.com` in `index.html` and replace every match.
- **Countdown**: change the date in `data-until` and the text next to it. Use a real date.
- **Price**: search for `$37` in `index.html`.
- **Sales video**: add it inside the hero in `index.html`, under the paragraph with class `lead`.
- **Testimonials**: only real buyers, with their permission. Add the name and quote under each photo in the section `#testimonios`.
- **Value stack**: the rows are in the list with class `stack`; the right column is the `<strong>` of each row.

## Preview

Open `index.html` in a browser, or run `python -m http.server` in this folder.
