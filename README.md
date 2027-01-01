# Yoin

**They talk. Yoin remembers.**

Yoin is a small Mac app that records your calls and writes them down. Recordings stay on your Mac. This is its website.

[![A telephone talks, the words fly to a board, and the call appears in Yoin](media/yoin.gif)](media/yoin.mp4?raw=true)

[Download it with sound](media/yoin.mp4?raw=true) (49 seconds, 9 MB)

## How it's made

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
- `media/`: the short film above, and `demo.mp4`, the film on the Features page
- `assets/`: the icon and pictures of the app, with made-up names in them, and the voices of the pretend call

The header and footer are repeated in each page, so change them in all four.

## Keep the comparison fair

The facts about other apps came from their own websites on 30 December 2026. Check them again before changing the date on the page.

## The download

`DOWNLOAD` at the top of `site.js` always gives the newest release of this repository. For a new version, make a release with a file called `Yoin.dmg`; the site needs no change. `appcast.xml` is the list installed copies check for updates; the app's own script writes it. Empty it and the button says "Download opens soon".

## The address

The site lives at [useyoin.com](https://useyoin.com). `CNAME` tells GitHub Pages so. The address is also in the head of each page, `robots.txt` and `sitemap.xml`. `assets/share.png` is the picture people see when someone shares a link.

## Good to know

The voices in the pretend call and the film are computer-made with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). Nobody real was recorded.

There are no trackers and no cookies. Day or night follows the visitor's computer; if they press the sun or moon, that choice is remembered in their own browser only. The two typefaces, Young Serif and Figtree, load from Google Fonts. Both use the SIL Open Font License.
