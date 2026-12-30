# Soneca

Put tabs you haven’t used for a few minutes to sleep. An extension for Firefox.

## Features

- **Inactive tabs** are unloaded from memory after the time you choose, 5 minutes by default.
- **Pinned tabs** and **tabs playing sound** are never put to sleep automatically.
- **Sleeping tabs** keep their icon and get a 💤 before the title. Click one and it reloads as usual.
- **Native**: uses Firefox’s own tab unloading, the same as **Unload Tab**.

## Usage

- **Click** the toolbar button to put this tab, or the window’s other tabs, to sleep.
- **Right-click** the button to choose what a click does and how long tabs stay awake (1, 5, 10, 15, 30 or 60 minutes).
- For any other time, go to `about:addons` → Soneca → **Preferences**.

## Privacy

No data leaves the browser.

## Development

```sh
npm ci --ignore-scripts   # install web-ext, in its locked version
npm test                  # run the tests
npm run lint              # validate the extension
npm run build             # build the .zip in web-ext-artifacts/
```

## Publishing

Raise `version` in `manifest.json` in the pull request. When it reaches `main`, GitHub Actions runs the checks and publishes the new version, with the listing in `store/amo.json`, on addons.mozilla.org.

## License

[MPL 2.0](LICENSE)
