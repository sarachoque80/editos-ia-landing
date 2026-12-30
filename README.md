# EditOS IA landing page

Static sales page (HTML, CSS and a small script). No build step and no dependencies.

- `index.html`: all the copy and sections
- `styles.css`: colours, fonts and layout
- `script.js`: countdown, sample videos and the mobile buy bar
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

## Second version

`editosialanding/` is a longer version of the page, served at `/editosialanding/`. It shares the hero, `styles.css`, `script.js` and `assets/` with the main page; `landing.css` holds only its extra pieces and `landing.js` runs the moving video strip. The strip holds the videos twice so it can loop: change both copies.
