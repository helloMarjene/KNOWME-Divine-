# KNOW ME — Divine Barhalehana

A separate, static KNOW ME profile for Divine Barhalehana. It follows the reference site's profile/configuration approach while keeping Divine's copy, contact details, image archive and motion styling inside this folder. The Arsene project is not changed.

## Run locally

Use a local HTTP server so the browser can load ES modules. From this folder, run:

```powershell
py -m http.server 4173
```

Then open `http://localhost:4173`. There is no package install or build step.

## Project map

- `index.html` — page shell, metadata and person structured data.
- `src/profile.js` — Divine's name, title, biography, contact information, optional social links and social-work introduction.
- `src/gallery.js` — curated photo records, descriptions, collection and composition hints.
- `src/portfolio.js` — image-led page rendering, chapter navigation, hero carousel, photo viewer, contact dock, share/vCard and QR behavior.
- `src/portfolio.css` — responsive editorial art direction, motion and reduced-motion layout.
- `assets/images/small/` — compressed 480 px responsive JPEG thumbnails; larger gallery views use the supplied full-size source files.
- `assets/originals/` — the 76 untouched source photographs.
- `assets/divine-barhalehana.vcf` — contact card for the floating save-contact action.
- `image-manifest.json` — original filename mapping, dimensions, collection, and duplicate notes.

## Profile configuration

Edit `src/profile.js` to update the supplied details. Social links stay hidden until `socialLinks` contains valid entries, for example:

```js
socialLinks: [
  { label: "Instagram", url: "https://www.instagram.com/your-confirmed-profile/" },
],
```

After publishing, set `person.contact.profileUrl` to Divine's confirmed canonical URL. When this is blank, sharing and the QR use the current public page address. The QR graphic is requested from QRServer at runtime; this requires an internet connection on the visitor's device. For an offline deployment, replace the QR image generation with a locally generated QR asset after the final URL is known.

If the phone or email changes, also update `assets/divine-barhalehana.vcf` so the direct download remains current. The in-page Save contact action builds a fresh vCard from `profile.js` and includes the public URL when available.

## Image curation and optimization

All 76 source files are preserved. The gallery uses 72 distinct photographs; the manifest notes three exact duplicate pairs and one near-duplicate pair. Images are split among portrait, style and moments compositions. 480 px JPEG thumbnails are generated for the initial responsive load; the larger supplied originals are selected for high-density screens and the photo viewer. Gallery images are lazy-loaded outside the opening slide.

The build environment had no WebP/AVIF encoder, so the package keeps the supplied JPEG originals for large views and adds quality-compressed 480 px JPEG thumbnails. Originals remain unchanged. To refresh the archive, regenerate the responsive thumbnails and update `src/gallery.js` plus `image-manifest.json` together.

## Motion and access

The hero portrait carousel and rotating word cue can be paused. Scroll reveals and carousel auto-rotation respect `prefers-reduced-motion`; navigation also has a visible scroll-progress line. The lightbox supports keyboard arrows, Escape and touch swipes. Icons are inline SVGs, not emoji glyphs.

## Deploy

Upload this folder as a static site to any HTTPS host. There is no server-side component. Set the canonical profile URL in `src/profile.js` after the host path is final, then verify the QR and share actions on that public URL. Google Fonts are loaded from fonts.googleapis.com, with local serif and sans-serif fallbacks.