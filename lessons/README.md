# Lessons Learnt

*Learn it. Embed it.*

The lessons learnt tool from Reliability +, as its own app. Anyone can use it from a web link, on a computer or a phone. It needs no account and no sign-in, and it works offline once opened.

- **Capture a lesson**: title, date, asset, RCA number and who prepared it, then the three slide sections:
  1. What went wrong?
  2. Why did it happen? (one point per line: Direct cause, Contributing factor, Root cause)
  3. Learning and improvements (the key learning, then improvements as bullet points)

  Plus a photo, and register fields: what was expected, category, type (prevent it or repeat it), impact area, severity, applies to, actions, owner, due date and status (Open, In progress, Embedded, Verified).
- **Track it** until it is embedded in a procedure, PM, design standard or training.
- **Export**: PowerPoint slides (one lesson, or every lesson shown in the list), a one-page bulletin (.html, or print), and an Excel register.

Slides use the built-in template in `template/`: a cover, one slide per lesson with a photo, and a closing slide. Actions, owners and action numbers stay off the slides; the slides show improvements.

## Use it

Open the hosted address: `https://<your-github-user>.github.io/<repository-name>/lessons/` (for this repository, https://6t46mntpnf-afk.github.io/RCA-workbench/lessons/).

To install it as an app:

- **Windows or Mac (Chrome or Edge):** click the install icon at the right of the address bar, or open the menu and choose *Install Lessons Learnt*.
- **iPhone or iPad (Safari):** tap Share, then *Add to Home Screen*.
- **Android (Chrome):** open the menu and tap *Install app* or *Add to Home screen*.

## Where data lives

Lessons are saved in the browser on each device, in IndexedDB. The database is called `lessons-learnt`, with a `lessons` store and a `meta` store (settings, and a user's own slide template if they load one). It is separate from Reliability +, even when both are served from the same site.

Nothing is sent anywhere. Lessons do not sync between devices or people. Use **Settings › Download a backup** to back up, and **Restore or import a file** to move or share lessons. The backup format is the same as Reliability +, so:

- a Reliability + backup opens here (its lessons are added; RCA and safety alerts are left out, and a lesson linked to an RCA keeps the RCA number and who prepared it), and
- a backup from this app opens in Reliability +.

## The slide template

`template/lessons-learnt-template.pptx` is built in. Slide 1 is the cover (the date and "RCA prepared by" list are filled in), slide 2 is the lesson layout (a title, three text boxes top to bottom, and a picture or a box named "Photo"), and the last slide closes the deck.

To change the built-in template, replace that file (keep the same layout and file name) and bump `CACHE` in `sw.js`. Anyone can also load their own template in **Settings**; it is kept on their device only.

The template refers to brand fonts but does not include them. On a computer without the fonts, PowerPoint shows a standard font instead. Do not add commercial font files to this repository: anything here is publicly downloadable.

Before replacing the template, clear personal names from its file properties (File › Info › Check for Issues › Inspect Document in PowerPoint), because the file is public.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: styles, page structure and all JavaScript in one file |
| `sw.js` | Service worker that caches the app and the template for offline use |
| `manifest.webmanifest` | App name, colours and icons used when it is installed |
| `icons/` | App icons (the Lessons Learnt mark) |
| `template/` | The built-in PowerPoint template |
| `vendor/jszip.min.js` | JSZip 3.10.1, builds the PowerPoint slides (MIT, see `vendor/jszip-LICENSE.md`) |
| `vendor/xlsx.full.min.js` | SheetJS 0.18.5, writes the Excel register (Apache 2.0, see `vendor/xlsx-LICENSE.txt`) |
| `vendor/manrope-latin-wght-normal.woff2` | Manrope typeface (SIL Open Font Licence, see `vendor/manrope-OFL.txt`) |

The folder is self-contained (it has its own copies of the vendor files), so it can move to its own repository or host as it is.

Inside `index.html`, the script is split into labelled sections (search for `/* ----------`): utilities, app identity, lessons model, storage, rendering, lesson sheet, photos, lesson slides, outputs, backup, events and boot.

The lesson fields, the slide builder (`lessonSlides`), the bulletin and the register match Reliability +. When one of these changes in Reliability +, make the same change here.

## Making a change

1. Edit `index.html` (or ask Claude to, pointing it at this folder).
2. From the repository root, run `python3 -m http.server 8000`, then open http://localhost:8000/lessons/.
3. In `sw.js`, change `CACHE` to a new version, for example `lessons-v1.0.1`, and update `version` in `APP` in `index.html`. Installed apps only pick up new files when `CACHE` changes.
4. Commit and push to `main`. GitHub Pages republishes within a minute or two.
