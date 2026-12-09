# Crochet & Co. — Scroll-Driven Product Website

A cinematic, scroll-driven landing page for a handmade crochet studio. Instead of a traditional product grid, the website introduces bouquets, keychains, bag charms and amigurumi through an interactive editorial lookbook.

[Explore the website](https://crochet-co.mexus.tech/) · [Commission a similar website](https://kunalgupta25.me/)

## Overview

The project explores how motion, photography and typography can turn a simple product showcase into a brand storytelling experience. Visitors can discover collections, inspect individual pieces, save their favourites and contact the studio directly through Instagram.



## Features

- **Cinematic hero:** Animated typography, image reveals and scroll-linked transitions.
- **Scroll-driven lookbook:** Vertical scrolling moves through four horizontal collection scenes, with direct collection navigation.
- **Interactive product details:** Native dialog windows display product images and descriptions.
- **Saved pieces:** A browser-local wishlist using `localStorage`, without an account or backend.
- **Craft storytelling:** Close-up photography and scroll-linked image movement.
- **Responsive layout:** Adapted layouts and imagery for desktop and mobile screens.
- **Motion preferences:** Reduced-motion handling, keyboard navigation support and focus restoration when closing dialogs.
- **Instagram ordering:** Direct links to the studio's profile and messages, with instructions for custom orders.

## Technology

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure and native dialogs |
| CSS3 | Responsive layouts, sticky scenes, transforms and transitions |
| Vanilla JavaScript | Scroll progress, interactions and saved pieces |
| Web Animations API | Hero entrance animation |
| requestAnimationFrame | Scheduling scroll-driven visual updates |
| WebP | Product photography assets |

The published implementation is a framework-free static frontend. It does not require a database, backend service, package installation or animation library.

## Project structure

```text
.
├── dist/
│   ├── index.html
│   ├── studio-base-v6.css
│   ├── studio-motion-v9.css
│   ├── studio-lookbook-v9.js
│   ├── instagram-orders.css
│   └── assets/
│       └── studio/
└── LICENSE
```

The repository contains the ready-to-serve website in `dist/`.

## Run locally

Clone the repository:

```bash
git clone https://github.com/KunalGupta25/crochet-and-co-scroll-driven-product-website.git
cd crochet-and-co-scroll-driven-product-website
```

Serve the static files using Python 3:

```bash
python -m http.server 8000 --directory dist
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

To deploy, publish the contents of `dist/` with any static web hosting service. No build step is required for the files in this repository.

## Project scope

This is a product showcase and brand landing page, not a full e-commerce platform. Orders are handled through Instagram rather than an integrated cart, payment gateway or checkout.

## Author & freelance commissions

Created by **Kunal Gupta**.

Want a cinematic, scroll-driven website like this for your brand or business? You can commission me through my portfolio at **[kunalgupta25.me](https://kunalgupta25.me/)**.

## License

The repository includes an [MIT License](LICENSE).

## SEO and deployment notes

The canonical website is https://crochet-co.mexus.tech/. The publish directory (`dist/`) contains `robots.txt`, `sitemap.xml`, `llms.txt` and a branded `404.html`. Homepage metadata includes Open Graph, X/Twitter cards and Organization, WebSite and WebPage JSON-LD. AI search crawlers are allowed; GPTBot is disallowed for training crawling.

### Cloudflare Workers (Static Assets)

The repository includes `wrangler.jsonc` with `assets.directory` set to `./dist` and `assets.not_found_handling` set to `404-page`. No Worker script, framework, Docker image or build step is required.

From the repository root, deploy with:

```bash
npx wrangler deploy
```

For an existing Worker, ensure the `name` in `wrangler.jsonc` matches the deployed Worker name. In Workers Builds, use the repository root, leave the build command empty and use `npx wrangler deploy` as the deploy command. Keep the existing custom domain configured in Cloudflare.

### Cloudflare Pages

Select the repository, choose no framework, leave the build command empty and set the build output directory to `dist`. Pages automatically serves the root `404.html` for missing paths.

### GitHub Pages

Publish the contents of `dist/` as the site root using a GitHub Actions Pages workflow or a dedicated publishing branch containing those files at its root. In Settings → Pages, select the corresponding publishing source. GitHub Pages automatically recognizes the root `404.html`.

The current canonical URLs, sitemap and error page root-relative links assume deployment at the root of `https://crochet-co.mexus.tech/`. If moving to another primary domain or to a GitHub Pages project subpath, update those URLs and the error page links accordingly before publishing.

### Verify deployment

Confirm the homepage, robots.txt, sitemap.xml and llms.txt return HTTP 200. A nonexistent path must return HTTP 404 with the branded error page, not redirect to the homepage or return a soft 404.

```bash
curl -i https://crochet-co.mexus.tech/nonexistent-page
```

Other static hosts should be configured to serve the root `404.html` with status 404. Python's basic local HTTP server does not implement the custom error page fallback.
