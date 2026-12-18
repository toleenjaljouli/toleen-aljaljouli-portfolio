# Toleen Al-Jaljouli — Portfolio

Personal portfolio of **Toleen Al-Jaljouli**, Business Development & Marketing Professional.

A clean, minimalist, responsive static website built with HTML, CSS and vanilla JavaScript. It has no build step and no dependencies.

**Live site:** https://portfolio-phi-ivory-d0g97g3y2t.vercel.app

## Sections

1. **Hero**: professional portrait, name, headline, introduction and email
2. **About**: professional background
3. **Professional Experience**: timeline (Manageperts; Al-Furqan Engineering Company)
4. **Core Competencies**: organized into professional categories
5. **Contact & Networking**: email, LinkedIn placeholder, "Let's Connect" CTA
6. **QR Code**: "Scan to View My Portfolio", clickable QR code with PNG and SVG downloads
7. **Footer**: professional email, `toleenjaljouli@manageperts.com`

## Design

| Role            | Color     |
|-----------------|-----------|
| Background      | `#f8f5f0` warm ivory |
| Surface tint    | `#f1ebe2` light oak  |
| Text            | `#1f1c19` deep charcoal |
| Secondary text  | `#5f5850` |
| Accent          | `#8a6a4c` muted bronze |

The palette is taken from the profile photo (oak panelling, stone-grey scarf, charcoal suit).
Type is **Cormorant Garamond** for headings and **Inter** for body text.

The portrait `toleen-portrait.jpg` is a head-and-shoulders crop of the original photo `toleen.jpeg`.
It has no retouching or AI generation. The original is kept in the repository and is not deployed.

## Project structure

```
portfolio/
├── index.html
├── style.css
├── script.js              # experience data, competencies, mobile menu, scroll spy
├── toleen-portrait.jpg    # cropped portrait used on the site
├── toleen.jpeg            # original photo (source, not deployed)
├── favicon.svg
├── QR-Code/
│   ├── qr-code.png        # high-resolution QR (2048 px)
│   └── qr-code.svg        # vector QR for print
├── .gitignore
└── .vercelignore
```

## Local preview

```bash
npx serve .
# or
python -m http.server 8000
```

## Deployment

Hosted on **Vercel** as a static site. To redeploy from this folder:

```bash
npx vercel --prod
```

## Editing content

Experience data and competency categories are in the data arrays at the top of `script.js`.
All other text is in `index.html`.

The QR code in `QR-Code/` points to the live portfolio URL. Regenerate if the URL changes.

## License

© Toleen Al-Jaljouli. All rights reserved.
