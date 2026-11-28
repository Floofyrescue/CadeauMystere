# Equations

Every line in `equations.txt` is one stroke of a drawing.
Open the website and watch them draw themselves, one by one,
in the same order as the printed pages.

---

## Setup (for the person giving the gift)

### 1. Add your equations
Open `equations.txt`, delete the sample lines, and paste in your full list:
one equation per line, in the order you want them drawn.
Lines starting with `#` are ignored.

### 2. Personalize
Edit `config.js`: the title, the message shown at the end, and the drawing speed.

### 3. Put it on GitHub and turn on the website
1. Create a new repository on GitHub and upload all the files in this folder
   (keep the `lib` folder as it is).
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**,
   pick `main` and `/ (root)`, and save.
4. After a minute or two, the site is live at
   `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`.
5. Put that address in `siteUrl` in `config.js` so the QR code points to it.

### 4. Print
Open `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/print.html`,
press Ctrl+P (Cmd+P on Mac), turn off "Headers and footers", and print.
The equations are numbered, and the last page has a QR code to the website.

### Previewing on your own computer
Browsers block the pages from reading `equations.txt` when you double-click
`index.html`, so start a tiny local server in this folder instead:

```
python -m http.server
```

Then open http://localhost:8000 (the drawing) or http://localhost:8000/print.html (the printout).

---

## Controls on the website

| Key | Action |
|-----|--------|
| Space | Pause / resume |
| + / − | Faster / slower |
| S | Skip to the finished drawing |
| R | Start over |

## Supported equation formats
- Cubic Bézier curves in Desmos form:
  `\left((1-t)^3*a + 3*t*(1-t)^2*b + 3*t^2*(1-t)*c + t^3*d, ...same for y...\right)`
- Line segments: `y = mx + b \left\{ x0 \leq x \leq x1 \right\}`

KaTeX (MIT license) and qrcode-generator (MIT license) are bundled in `lib/`.
