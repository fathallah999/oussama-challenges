OUSSAMA BIBEURSE — Logo Assets

Files included:
- `logo-main.svg` — Primary horizontal logo (vector SVG)
- `logo-circle.svg` — Circular avatar/social version (vector SVG)
- `logo-transparent.svg` — Same as main but with transparent background
- `favicon.svg` — Small monogram/favicon (64x64 SVG)

Notes & usage:
- All files are vector SVG and scalable to any size without loss of quality.
- The contact number `+4917676482420` is included exactly as requested. No other phone numbers, emails, or URLs are present.
- To export PNG or ICO for web use, use a tool like Inkscape, Adobe Illustrator or ImageMagick.

Example ImageMagick command to create a PNG (recommend 2x for retina):

```
magick convert -background none logos/logo-main.svg -resize 2400x logo-main@2x.png
```

Example Inkscape CLI export:

```
inkscape logos/logo-main.svg --export-type=png --export-filename=logo-main.png --export-width=1600
```

Favicon (ICO) creation via ImageMagick:

```
magick convert logos/favicon.svg -resize 64x64 favicon-64.png
magick convert favicon-64.png favicon.ico
```

If you want source in EPS or PDF vector formats for print, I can provide them as well.
