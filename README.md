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

Configure the static web server to serve `404.html` with HTTP status 404 for missing paths. For example, within an existing Nginx server block whose root points to the published directory:

```nginx
error_page 404 /404.html;
location / {
    try_files $uri $uri/ =404;
}
location = /404.html {
    internal;
}
```

Merge this into the existing configuration rather than adding duplicate location blocks. Do not redirect missing URLs to the homepage or return HTTP 200 for missing paths. After deployment, confirm the homepage, robots.txt, sitemap.xml and llms.txt return 200 and a nonexistent URL returns 404.
