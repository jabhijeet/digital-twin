# Abhijeet Joshi: interactive career page

A static personal page with an **"Ask my twin"** panel: visitors ask questions about my career and get answers drawn only from my CV and public projects, with the sources, a confidence score and the steps that picked them. If a question isn't covered, the twin says so instead of guessing.

- No server, no build step, no API key, no cost. Hosted on GitHub Pages.
- Everything runs in the visitor's browser. Questions are not sent or stored.
- No language model: answers are short, hand-checked cards quoted word for word.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page layout and fixed text |
| `Abhijeet_Joshi_CV.pdf` | Public CV behind the "Download CV" button |
| `css/site.css` | Styles |
| `js/data.js` | **All personal content**: profile, roles, skills, and the twin's knowledge cards |
| `js/engine.js` | The twin: tokenize and expand, score, re-rank, grounding check |
| `js/app.js` | Renders the page from `data.js` and wires up the twin |

To change what the page or the twin says, edit `js/data.js` only. Each knowledge card has `keywords` (what questions it should match) and `answer` (quoted verbatim). A card with `pending: true` has no answer yet, `solo: true` is never combined with another card, and questions matching `PRIVATE` are always redirected to a direct conversation.

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Publish on GitHub Pages

1. Push this folder to a public repository.
2. Settings → Pages → Build and deployment → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)`.
3. The site appears at `https://<username>.github.io/<repository>/` within a few minutes. Naming the repository `<username>.github.io` serves it at the root instead.
