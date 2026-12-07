# Inavshi

Website for Inavshi, custom printed mugs (single and bulk orders).

Plain HTML, CSS and JavaScript. No build step.

## Files

- `index.html` – page content
- `styles.css` – colours, layout, animations
- `script.js` – live mug designer and order form
- `favicon.svg` – site icon

## Set your contact details

Open `script.js` and edit the `CONFIG` block at the top:

```js
const CONFIG = {
  email: "hello@inavshi.com",
  whatsapp: "919876543210", // country code + number, digits only
};
```

The order form opens the visitor's email app with the order pre-filled and sent to `email`.

## Deploy on Vercel

1. In Vercel, click **Add New → Project** and import this GitHub repo.
2. Framework preset: **Other**. Leave build command and output directory empty.
3. Click **Deploy**. Every push to `main` redeploys automatically.

## Run locally

```bash
npx serve .
```
