# L-TUTOR PWA update

L-TUTOR now includes Progressive Web App (PWA) support.

## What was added
- `manifest.webmanifest`: app name, icon, launch URL and standalone display mode.
- `service-worker.js`: caches the app shell and local static assets, and provides a basic offline fallback to the homepage.
- `pwa.js` / `pwa.css`: adds an **Install L-TUTOR App** button to the site's HTML pages and handles supported browser install prompts.
- `images/app-icon-192.png` and `images/app-icon-512.png`: app icons generated from the existing L-TUTOR logo.
- All 29 HTML pages link to the manifest and PWA install support.

## Deployment
Upload/push the complete updated site to the same HTTPS hosting root as the existing website. Do not place the PWA files in a separate subfolder. The existing Firebase Hosting configuration already serves the project root (`public: "."`).

After deployment:
1. Open the website in an up-to-date Chrome browser on Android.
2. The **Install L-TUTOR App** button should appear. Tap it and confirm installation.
3. If the browser has not offered its install prompt yet, use the browser menu and select **Install app** or **Add to Home screen**.
4. On iPhone/iPad, open the site in Safari, tap Share, then **Add to Home Screen**.

PWA installation requires HTTPS (or localhost during development). The website's Firebase Authentication, Firestore and other existing application code have not been intentionally changed. The service worker only handles same-origin GET requests; third-party Firebase and Cloudinary requests are left to the network.

## Updating later
When making significant service-worker/offline-cache changes, increment the `CACHE_NAME` version in `service-worker.js` (for example, `ltutor-pwa-v2`) so installed clients replace the old cache.
