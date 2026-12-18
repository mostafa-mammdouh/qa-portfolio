# Mostafa Mamdouh · Senior Software QA Engineer

[Portfolio](https://mostafa-mammdouh.github.io/qa-portfolio/) · [Desktop](1440.png) · [Mobile](390.png)

## Architecture

```mermaid
flowchart LR
Evidence --> reports.json --> React
React --> Vite --> Pages
public --> Vite
```

The React entry point is main.tsx. CheckoutNote.tsx illustrates the timing issue in check 47, cases.ts stores demonstration scenarios, and public contains the approved CV, GitHub Actions reports and source archives. Update reports.json together with the HTML snapshots after reviewing new results.

## Build and verify with Node 24

```sh
npm ci
npx playwright install --with-deps chromium
npm run build
npm test
npm run dev
```

The production preview passed Chromium checks at 320, 390, 768 and 1440 pixels, axe scans at 390 and 1440 pixels, anchor and asset checks and a PDF download on 18 December 2026. Automated checks do not establish full WCAG conformance. Set PUBLIC_URL to run verify.mjs against the deployment. The Pages workflow builds, tests and deploys main.

[Published GitHub profile](https://github.com/mostafa-mammdouh)
