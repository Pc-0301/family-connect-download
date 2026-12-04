# Family Connect – Download Website

Official download page for **Family Connect**, an Android application (Kotlin, Firebase Authentication and Firebase Realtime Database).

- Live site (after GitHub Pages is enabled): https://pc-0301.github.io/family-connect-download/
- Repository: https://github.com/Pc-0301/family-connect-download
- Release: `v1.0.0`, asset `FamilyConnect-v1.0.0.apk`
- Direct download: https://github.com/Pc-0301/family-connect-download/releases/latest/download/FamilyConnect-v1.0.0.apk

The site is plain HTML5, CSS3 and vanilla JavaScript. It has no backend, no frameworks, no trackers and no paid services.

> Family Connect is distributed as a direct APK. It is **not** on the Google Play Store, and the site makes no Play Store, certification or security-audit claims.

---

## Folder structure

```
family-connect-download/
├── index.html            Landing page (all 10 sections)
├── privacy.html          Privacy policy DRAFT (items marked "To confirm")
├── style.css             Brand colour tokens and responsive layout
├── script.js             Mobile menu, gallery, support email configuration
├── README.md             This file
├── .nojekyll             Tells GitHub Pages to serve files as-is
├── .gitignore
├── assets/
│   ├── logo.svg          App logo (also used as favicon source)
│   ├── favicon.svg       Browser tab icon
│   ├── qr-code.svg       REAL QR code encoding the GitHub Pages URL (vector)
│   ├── qr-code.png       Same QR code as a large PNG for printing and slides
│   └── screenshots/
│       ├── home.jpg           Real screenshot: Home Screen
│       ├── group-details.jpg  Real screenshot: Group Details
│       ├── favorites.jpg      Real screenshot: Favorites
│       ├── emergency.jpg      Real screenshot: Emergency
│       ├── settings.jpg       Real screenshot: Settings (phone number hidden)
│       └── group-icons.jpg    Real screenshot: Group icons
└── tools/                Optional build-time scripts (not needed to run the site)
    ├── package.json
    ├── generate-qr.mjs   Regenerates assets/qr-code.svg
    └── verify-qr.mjs     Checks that the QR code decodes to the site URL
```

The APK is **not** stored in this repository. It stays attached to the GitHub Release.

---

## 1. Enable GitHub Pages (manual step)

1. Commit and push these files to the `main` branch of `Pc-0301/family-connect-download`.
2. Open the repository on GitHub.
3. Click **Settings**.
4. In the left sidebar, click **Pages**.
5. Under **Build and deployment → Source**, choose **Deploy from a branch**.
6. Under **Branch**, select **main** and the folder **/ (root)**.
7. Click **Save**.
8. Wait 1–2 minutes, then open https://pc-0301.github.io/family-connect-download/ and confirm it loads.

The site was not published automatically. Publishing is your decision.

## 2. Publish the APK (manual step)

The download button points to the **latest** GitHub Release asset. Verify it is published:

1. Open https://github.com/Pc-0301/family-connect-download/releases.
2. Confirm the release `v1.0.0` is published (not a draft) and has the file **`FamilyConnect-v1.0.0.apk`** attached.
3. Open https://github.com/Pc-0301/family-connect-download/releases/latest/download/FamilyConnect-v1.0.0.apk and confirm it downloads.

If you rename the asset, update every occurrence of `FamilyConnect-v1.0.0.apk` in `index.html`, and the file size in the download section.

### Verified on 4 December 2026

| Check | Result |
|---|---|
| GitHub release `v1.0.0` | Published, not draft or pre-release |
| Release asset | `FamilyConnect-v1.0.0.apk`, 12,736,359 bytes (12.7 MB) |
| Asset SHA-256 | `17956f36878a4af23c0371729f5dd8d7a8d45c2b98ff582f91e5087497396dff`, matches the local copy |
| Direct URL `releases/latest/download/FamilyConnect-v1.0.0.apk` | Redirects (302) to the asset |
| Manifest (aapt) | Package `com.example.sem_iii`, versionName `1.0`, minSdk 24 (Android 7.0), targetSdk 35 |
| `Family Connect.apk` | **Not present.** The actual asset name is `FamilyConnect-v1.0.0.apk`, so the site uses that name. |

Note the manifest declares `versionName 1.0` and `versionCode 1`, while the release tag is `v1.0.0`. The site displays "Version 1.0.0" as the release version.

## 3. Verify the QR code

The QR code in `assets/qr-code.svg` encodes `https://pc-0301.github.io/family-connect-download/`.

```powershell
cd tools
npm install
npm run verify-qr
```

Expected output:

```
PNG decode: OK -> https://pc-0301.github.io/family-connect-download/
SVG module check: OK (svg dark modules 565, expected 565, matrix 33x33)
```

To regenerate the QR code after changing the URL in `tools/generate-qr.mjs`:

```powershell
cd tools
npm run qr
```

## 4. Configure the support email (manual step)

No contact address is invented. Open `script.js` and change:

```js
var SUPPORT_EMAIL = 'your-email@example.com';
```

to your real support address. Every "Contact" link on both pages reads this value.

## 5. Replace the screenshot placeholders (manual step)

Six screenshots are real captures from the app. Only the Family Contacts slot is still a labelled placeholder.

1. Add a screenshot to `assets/screenshots/`, for example `contacts.jpg`. Hide any phone numbers or personal details first, because the site is public. Keep the original proportions (about 720 × 1613 for a phone screenshot).
2. In `index.html`, find the placeholder `<div class="phone-placeholder">` for that screen, and replace the whole `<div class="phone-placeholder" …>…</div>` with:

   ```html
   <img src="assets/screenshots/contacts.jpg" width="720" height="1613" loading="lazy" alt="Describe what the screenshot shows">
   ```

Only add screenshots of features that exist in the app version you are publishing. Do not add mock-ups.

## 6. Items to confirm before publication

These could not be confirmed from the repository or the APK alone:

- **Features.** The page lists all ten features you requested. Confirm each one is implemented in v1.0.0. In particular, confirm **Location Sharing** and **Safety Monitoring**, and remove any that are incomplete.
- **Privacy policy.** Every `To confirm` item in `privacy.html`, including data categories, purposes, third parties, retention, deletion and children's use. Remove the DRAFT banner only after review.
- **Permissions.** The APK declares contacts, location, phone call, SMS and notification permissions. Confirm the use of each one. The APK also declares advertising and attribution permissions from included libraries; check whether any analytics or advertising SDK is used.
- **Developer name, support email and last-updated date.**
- **Package name.** The APK package is `com.example.sem_iii`. That is fine for a project submission, but confirm it is the identifier you want users to see.
- **Icon and screenshots.** The logo is a simple SVG made for this site. Replace it if you have an official app icon.

## 7. Local testing

Serve the folder with any static server, for example:

```powershell
cd D:\FamilyConnectDownloadWebsite
npx --yes serve -l 8080 .
```

Then open http://localhost:8080. Browsers block nothing on `file://`, but the gallery and the mobile menu work best over HTTP.

## Accessibility and standards

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and one `h1` per page.
- Skip link, visible focus outlines, and buttons with accessible names.
- Colour contrast: text `#F8F6F0` and muted `#AAA6A0` on `#111111` and `#202020` meet WCAG AA for body text. Dark text `#111111` on the golden accent `#F5CE55` is high contrast.
- `prefers-reduced-motion` is respected; smooth scrolling is turned off.
- Open Graph, Twitter card, theme colour and favicon are set in `index.html`.
