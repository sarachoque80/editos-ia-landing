# EditOS IA landing page

Static sales page (HTML, CSS and a small script). No build step and no dependencies.

- `index.html`: all the copy and sections
- `styles.css`: colours, fonts and layout
- `script.js`: moving bars, sample videos and the mobile buy bar
- `assets/`: images, icons, fonts and sample videos

## Common changes

- **Checkout link**: search for `pay.hotmart.com` in `index.html` and replace every match.
- **Price**: search for `$37` in `index.html`.
- **Sales video**: replace the image inside `<div class="hero__media">`.
- **Testimonials**: only real buyers, with their permission. They go in the section marked `data-slot="testimonios"`.

## Preview

Open `index.html` in a browser, or run `python -m http.server` in this folder.
