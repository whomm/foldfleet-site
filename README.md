# FoldFleet · Printable paper projects

[**Make a 2027 Q1 Desk Calendar Cube**](https://whomm.github.io/foldfleet-site/cal2027/) · [**Open Seam Finder**](https://whomm.github.io/foldfleet-site/cal2027/seam-finder.html) · [**Free 300 DPI PDF tools**](https://whomm.github.io/foldfleet-site/#generator)

No login needed. Personalize a one-sheet desk cube, choose A4 or US Letter, then export a vector PDF or a 300 DPI PNG. Your label stays in your browser.

[**Get all 12 months · 3 themes · US$0.99**](https://weiming74.gumroad.com/l/2027-3d-desk-calendar?wanted=true) · [See product details](https://weiming74.gumroad.com/l/2027-3d-desk-calendar)

[![Free Q1 cube preview with January, February and March, goals and notes](assets/q1-preview.png)](https://whomm.github.io/foldfleet-site/cal2027/)

## From sheet to solid

1. Print at actual size. Check the reference rulers before cutting.
2. Cut the solid outline and fold along the dashed lines.
3. Use [Seam Finder](https://whomm.github.io/foldfleet-site/cal2027/seam-finder.html) to match the seven cube joins. For the two-sheet dodecahedron, switch to [the 20 full-year joins](https://whomm.github.io/foldfleet-site/cal2027/seam-finder.html#full). A printable checklist is available for both paper sizes.

## Run locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:8000/). No build step is required.

- `app.js` draws the five activity sheets and exports a single-page PDF.
- `cal2027/cube.js` renders the cube net and writes the vector PDF.
- `cal2027/seam-finder.html` highlights matching edges on the unfolded nets.

The free cube is for personal use only. See the [Lato font license](cal2027/OFL.txt).

**Suggested GitHub topics**
`2027-calendar` · `papercraft` · `dodecahedron` · `printable` · `pdf-generator` · `origami` · `kids-activities`
