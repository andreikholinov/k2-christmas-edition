# K2 Christmas Edition v1.0.0

It's beginning to look a lot like… SmartForms! 🎄

The first stable community release brings four festive visual styles to standard
Nintex Automation (K2) SmartForms: Classic Christmas, Winter Elegance, Midnight
Christmas and Nordic Christmas.

### Highlights

- Four original seasonal backgrounds and decorated Item/List View headers.
- Configurable View Header height, ornaments and optional falling snow.
- Preserves the existing Style Profile for the underlying form and controls.
- Headerless View support and reversible per-form activation via Literal Data Label.
- Standalone, self-contained JavaScript — no external runtime libraries or CDN.
- IIS installation instructions, configuration reference and a smoke-test page.

### Getting started

Download the server release ZIP, publish the versioned JavaScript to an approved
static server location, and use the included Data Label example. See the README
and installation guide for the full steps. To remove the decoration, disable or
remove the dedicated Literal Data Label and reload the form.

### Compatibility

Visually validated with K2 5.9.1 Runtime and Style Profiles. The release candidate
was successfully tested on the author's local server; v1.0.0 retains its runtime
logic and artwork. Test on your own environment before production deployment.
This is an independent community extension, not an official Nintex release.

MIT License © 2026 Andrey Kholinov.

May all your approvals be on time and all your snowflakes be pointer-events: none. ☃️
