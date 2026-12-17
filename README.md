# 🎄 K2 Christmas Edition

**Bring a little Christmas magic to your K2 SmartForms.**

A lightweight, standalone seasonal visual extension for standard **Nintex Automation
(K2) SmartForms**, created as a community project. Four festive themes, decorative View
Headers and optional snowfall — without redesigning a workflow, editing a SmartObject,
or replacing the existing Style Profile.

> **Stable release v1.0.0.** This is an independent community extension, not an official Nintex product release.
> Visually validated on a K2 5.9.1 test form using Style Profiles, including Item View,
> List View, and a headerless footer. The release candidate also passed the author’s local server test. Follow the server acceptance checklist before
> production rollout; other K2 versions have not been certified.

![Nordic Christmas on a real K2 SmartForm](docs/images/nordic-runtime.webp)

## Four festive themes

| Theme | Background |
|---|---|
| **Classic Christmas** — `classic` | <img src="assets/backgrounds/classic.webp" width="320" alt="Decorated Christmas tree and snowy forest"> |
| **Winter Elegance** — `winter` | <img src="docs/images/winter-wallpaper-preview.webp" width="320" alt="Icy blue background texture preview"> |
| **Midnight Christmas** — `midnight` | <img src="assets/backgrounds/midnight.webp" width="320" alt="Night skating rink with a snowy street lantern"> |
| **Nordic Christmas** — `nordic` | <img src="assets/backgrounds/nordic.webp" width="320" alt="Frosted window and a delicate sage Christmas tree"> |

## Why it is independent

- One self-contained, versioned runtime JS file; no jQuery, CDN, server extension, or runtime dependencies.
- Local header color and optional height overrides; the original Style Profile remains responsible for the rest of the form.
- Decorative backgrounds instead of replacing native collapse/expand controls.
- Headerless views stay untouched; snow is clipped outside the form paper.
- Supports detecting newly rendered views, theme switching, reduced-motion preference, and reversible enable/disable.
- Disabled unless explicitly enabled; no automatic schedule and no modifications to rules, data, SmartObjects or workflows.

## Quick start

1. Download the built versioned script from `dist/` or the corresponding GitHub release.
2. Publish it to an authorized static path on the K2 Runtime server. Example: `/extensions/k2-christmas/`.
3. Create a dedicated **Literal Data Label** on the test SmartForm. Copy the
   [Data Label loader](examples/data-label.html) and adjust the URL if necessary.
4. Set the initial theme and options.

Example initialization after the JS has loaded:

```javascript
K2Christmas.enable({
  theme: "nordic",
  headerHeight: 48,
  background: true,
  viewHeaders: true,
  decorations: true,
  snow: true,
  snowIntensity: "light"
});
```

Use `K2Christmas.disable()` to restore the native look immediately. Remove or disable
Literal on the dedicated Data Label and reload the form to remove the extension permanently
from that form.

For a standalone delivery/activation test, serve the contents of `dist/` and open
`smoke-test.html` beside the JS. The fixture is not an actual SmartForm Runtime.

## Documentation

- [Local IIS deployment and Data Label integration](docs/INSTALL_IIS.md)
- [Full configuration reference and examples](docs/CONFIGURATION.md)
- [Server acceptance test](docs/SERVER_TEST_PLAN.md)
- [GitHub publication checklist](docs/GITHUB_RELEASE.md)
- [Changelog](CHANGELOG.md)

## Build from source

Requires Node.js 18+ (Node.js 22 is used by CI). No packages need to be installed.

```bash
npm run build
npm test
```

The build embeds the WebP/PNG assets listed in `assets/manifest.json` into the readable
source template and writes the versioned JS, loader, smoke page and SHA-256 checksum.
The source template itself is not the deployable file; use the generated versioned
file in `dist/`.

## Compatibility and scope

The accepted visual pilot was validated against actual K2 5.9.1 runtime captures
and screenshots with Style Profiles. Item and List View headers were decorated;
a headerless footer remained unchanged. The latest Classic screenshot demonstrates
the native calendar on top of the decorated form:

![Classic Christmas with native Calendar in K2 Runtime](docs/images/classic-runtime-calendar.webp)

The release candidate was successfully tested on the author’s local server.
Verify static delivery and Literal Data Label integration using the supplied test plan
in your own environment before rollout. The module may
require adaptation for other DOM structures, custom skin implementations or policies
that restrict runtime CSS or data-URI images.

Happy holidays, K2 community! May your approval tasks be shorter than Santa's list. 🎅

## License

K2 Christmas Edition is distributed under the [MIT License](LICENSE).

Copyright (c) 2026 Andrey Kholinov. The project-created runtime artwork is bundled
with the extension. Nintex and K2 product names and the underlying SmartForms
interface are referenced for compatibility and demonstration; this independent
project does not grant rights to the underlying platform.

The stable release preserves the tested release candidate’s runtime logic and artwork.
