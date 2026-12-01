# Angband — Official Website

Static site for **Angband**, the progressive / power metal band from Tehran (founded 2004 by Mahyar Dean).
Content migrated from the original Weebly site (angbandmetal.weebly.com).

## Structure
```
index.html            Home
about/                Biography
news/                 News archive (2008–2023)
discography/          Albums, track lists, credits, reviews
media/                Videos (YouTube, loaded on click)
members/              Line-up
gallery/              Photos + lightbox
404.html              Custom not-found page
assets/css/style.css  All styles
assets/js/main.js     Mobile menu, reveal animations, video loader, lightbox
assets/img/           Optimised images (WebP + JPEG); img/source/ keeps the original Weebly files
```
Plain HTML/CSS/JS — no framework or build step required. Hosted on GitHub Pages.

## Before switching to a custom domain
Canonical, Open Graph, sitemap and robots URLs currently point to the GitHub Pages preview
(`https://mahyardean.github.io/Angband-Website/`). Update them to the final domain at go-live,
and change the root path in `404.html` from `/Angband-Website/` to `/`.
