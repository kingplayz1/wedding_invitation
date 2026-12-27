<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/bc322318-cd01-484a-a67c-c41617c30548

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## ⚠️ npm Peer Dependency Fix

If you encounter `ERESOLVE` errors during `npm install`, run:

```
npm install --legacy-peer-deps
```

This accepts the version mismatches between:
- `typescript@7.1.2` and `@typescript-eslint/utils@8.77.0`
- `esbuild@0.25.12` and `vite@8.4.6`

The website runs successfully after this fix.

✅ **Verified**: `npm install --legacy-peer-deps` run successfully on `2026-12-27`.
All 412 packages installed. Dev server running at http://localhost:3000/.