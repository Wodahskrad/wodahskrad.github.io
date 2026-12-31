# Mouad Akli — Portfolio

Static site in HTML, CSS and JavaScript. No framework, no dependency, no build step.

## Files

| File | Contents |
|---|---|
| `index.html` | All text content and structure |
| `style.css` | Colors, sizes, layout |
| `script.js` | Dark/light mode, mobile menu, FR/EN language toggle |
| `assets/` | Photo, CV, font, icon, social preview image |

## Editing the site

| I want to… | I do |
|---|---|
| Change a text | Find it in `index.html` and replace it (in both languages in `script.js` for the matching `data-i18n` key) |
| Add an experience | Copy a `<li>` block in the Experience section, paste it first and edit it; add translations for the new keys in `script.js` |
| Add a skill | Add `<li>Name</li>` in the right list in the Skills section |
| Change a color | Edit the value at the top of `style.css`, in both light and dark mode |
| Update the CV | Replace `assets/cv-mouad-akli.pdf` keeping that exact name |
| Change the photo | Replace `assets/portrait.jpg` keeping that exact name, ideally at 560 × 709 px |
| Add or remove a section | Add or remove the `<section>` block and its nav link |

If your job title or employer changes, also update the top of `index.html`: `title`, `description`, the `og:` lines and the `application/ld+json` block. The image `assets/partage.png` also contains the job title.

## Language toggle

The site supports English (default) and French. All translatable strings are in the `translations` object at the top of `script.js`, keyed by `data-i18n` attributes in `index.html`. To add a string:

1. Add `data-i18n="my-key"` to the HTML element.
2. Add `'my-key': 'English text'` to `translations.en` in `script.js`.
3. Add `'my-key': 'Texte français'` to `translations.fr`.

## Preview locally

Open `index.html` in a browser, or run:

```
python3 -m http.server
```

then open http://localhost:8000.

## Deploy

```
git add .
git commit -m "Update site"
git push
```

GitHub Pages updates automatically, usually within a few minutes.

## Font licence

Inter, under the SIL Open Font License 1.1 (`assets/inter-licence.txt`).
