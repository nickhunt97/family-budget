# family-budget

GitHub Pages wrapper for the N&H Budget Apps Script web app.

The page is a full-screen iframe around the /exec URL. That is the only thing
it does. It exists so the budget is installable on a phone with its own icon --
Apps Script cannot be installed as a PWA directly, because its HTML is served
inside Google's sandboxed iframe.

## Files

| file | purpose |
|---|---|
| index.html | the iframe wrapper, loading screen, build stamp |
| manifest.webmanifest | PWA manifest - name, icons, standalone display |
| sw.js | service worker. CACHES ICONS ONLY |
| icons/ | app icons, incl. a maskable one for Android |

## Rules

- **Never cache index.html in sw.js.** If you do, GitHub uploads silently
  appear to do nothing.
- The loading screen uses a **fixed timer then fade**. Never wait on `onload`
  or a `postMessage` from the iframe - neither fires reliably.
- The Apps Script deployment must be **Who has access: Anyone**. Any other
  setting forces a Google sign-in, and sign-in pages refuse to load inside
  another site, so the app hangs.
- Bump `W-x.y.z` in index.html and `CACHE` in sw.js on every change, so what
  is live is obvious.

## Setup (once)

Settings -> Pages -> Source: Deploy from a branch -> main / root.
Live at https://nickhunt97.github.io/family-budget/

## Changing the backend URL

The /exec URL is in index.html, on the iframe's `src`. If you redeploy the
Apps Script as a *new deployment* rather than a new version, the URL changes
and this must be updated. Using **Manage deployments -> New version** keeps
the URL stable, which is what you want.
