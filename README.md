# Yoin website

The page for [Yoin](index.html), a small Mac app that records your calls and writes them down.

Plain HTML, CSS and JavaScript. Nothing to install and nothing to build.

## See it on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html`: the first page, a phone call you can record
- `features.html`, `compare.html`, `questions.html`: the other pages
- `style.css`: the look of every page
- `scenes.js`: the pixel pictures, all drawn in code
- `site.js`: runs the pictures, the phone call, the cord down the page and the download button
- `try.js`: the pretend call you can play and the page you can draw on
- `assets/`: the icon and pictures of the app, with made-up names in them, and the voices of the pretend call

The header and footer are repeated in each page, so change them in all four.

## Keep the comparison fair

The facts about other apps came from their own websites on 30 December 2026. Check them again before changing the date on the page.

## Turn on the download

Put the address of the finished app in `DOWNLOAD` at the top of `site.js`. Until then the button says "Download opens soon".

## Good to know

The voices in the pretend call are computer-made with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). Nobody real was recorded.

There are no trackers and no cookies. Day or night follows the visitor's computer; if they press the sun or moon, that choice is remembered in their own browser only. The two typefaces, Young Serif and Figtree, load from Google Fonts. Both use the SIL Open Font License.
