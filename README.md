# Product Hunt Yesterday New Tab

Redirects to yesterday's Product Hunt daily leaderboard.

Public redirect page:

https://agmontpetit.github.io/producthunt-yesterday-new-tab/

## Chrome New Tab Page

Chrome only allows a custom New Tab page through an extension. This repo includes
a tiny unpacked extension in `chrome-extension/`.

To install it:

1. Open `chrome://extensions` in Chrome.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select `/Users/alex/code/producthunt-yesterday-new-tab/chrome-extension`.
5. If Chrome asks whether to keep the new tab page change, choose to keep it.

If the extension is already installed, open `chrome://extensions` and click the
reload button on `Product Hunt Yesterday New Tab` after pulling changes.

To disable it, remove or disable `Product Hunt Yesterday New Tab` from
`chrome://extensions`.

The extension icon source lives at `chrome-extension/icons/icon.svg`. Generated
PNG sizes are committed because Chrome reads them directly from the manifest.
