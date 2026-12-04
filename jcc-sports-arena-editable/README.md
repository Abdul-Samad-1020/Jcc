# JCC Sports Arena — Editable Website

A simple HTML, Tailwind CSS and vanilla JavaScript website. No npm install or build step is required.

## Run locally
1. Extract this ZIP.
2. Open `index.html` in Chrome/Edge.
3. Internet is required for Tailwind CDN, Google Fonts, Font Awesome and the remote Unsplash photos.

## Where to edit things

| What you want to change | File / place |
|---|---|
| Page text, headings, address, player names and page sections | `index.html` |
| Colors and fonts | `assets/js/tailwind-config.js` |
| Custom CSS, hover effects and scrollbar | `assets/css/styles.css` |
| Navigation, gallery, lightbox, form validation and page switching | `assets/js/main.js` |
| Gallery photos/titles/categories | `galleryItems` array near the top of `assets/js/main.js` |
| SEO title and description | `<title>` and meta description in `index.html` |

## Add a gallery photo
Open `assets/js/main.js`, find `const galleryItems = [...]`, and add an object:
```js
{ id: 8, title: 'My new photo', category: 'cricket', url: 'assets/images/my-photo.jpg' }
```
Put your image in `assets/images/`. Categories currently used: `cricket`, `badminton`, `ludo`, `community`.

## Add player photos
Put photos in `assets/images/`, then update the relevant player `<img src="...">` in `index.html`.

## Important notes
- The contact form currently performs front-end validation and shows a success message; it does **not** send messages to an email or database. Connect a backend or form service to receive submissions.
- Replace placeholder contact details and confirm the exact arena address, opening hours, player names and facility specifications before publishing.
- External libraries and online images load from their providers; this package does not include those third-party assets.
- `assets/images/` is included as the folder for your own local photos.
