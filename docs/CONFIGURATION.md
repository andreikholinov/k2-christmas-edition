# Configuration reference

K2 Christmas Edition v1.0.0 is a standalone JavaScript extension. Loading
the file only exposes the `K2Christmas` API; it does not activate decorations until
`enable()` is called. All background and header artwork is embedded in the JS file.

## Complete initialization

```javascript
K2Christmas.enable({
    theme: "classic",
    background: true,
    viewHeaders: true,
    headerHeight: 48,
    decorations: true,
    snow: true,
    snowIntensity: "light",
    backgroundTarget: "body",
    formSelector: ".runtime-form > .form"
});
```

All options are optional. A new call to `enable(options)` merges the supplied values
with the defaults below (not with the previous call).

## Supported parameters

| Property | Type | Default | Allowed values and behavior |
|---|---|---|---|
| `theme` | string | `"classic"` | `"classic"`, `"winter"`, `"midnight"`, `"nordic"`. See theme descriptions below. |
| `background` | boolean | `true` | `true` applies the seasonal page backdrop; `false` preserves the Style Profile's original backdrop. |
| `viewHeaders` | boolean | `true` | `true` applies local header colors (and optionally header height/artwork); `false` leaves all View Headers native. |
| `headerHeight` | integer or null | `48` | Integer **28–80** pixels, or `null` to preserve the native Style Profile height. Effective only when viewHeaders is true. Height can intentionally move subsequent content. |
| `decorations` | boolean | `true` | `true` enables ornaments, header garland and snow cap according to the chosen theme; `false` keeps only header colors/height. Effective only with viewHeaders. Artwork shrinks or disappears if a title or narrow layout leaves too little space. |
| `snow` | boolean | `true` | `true` enables snowfall outside the form paper; `false` removes the snow overlay. Independent of background. |
| `snowIntensity` | string | `"light"` | `"light"` (40 particles), `"medium"` (65), `"heavy"` (90). Visible count depends on form dimensions and clipping. |
| `backgroundTarget` | CSS selector string | `"body"` | Advanced. Selects the page backdrop in the current document. Cannot target the form itself or its descendants. Leave unchanged for the verified K2 5.9.1 layout. |
| `formSelector` | CSS selector string | `".runtime-form > .form"` | Advanced. Selects the runtime form paper; scopes header discovery and snow exclusion. Leave unchanged unless testing another DOM structure. |

Boolean and string types are validated. For example, use numeric `48`, not
`"48px"`, and boolean `true`, not `"true"`.

## Theme gallery

| Option | Display name | Design |
|---|---|---|
| `"classic"` | Classic Christmas | Snowy evergreen forest, decorated Christmas tree, red View Headers, red/gold ornaments and candy canes. |
| `"winter"` | Winter Elegance | Icy blue and silver, delicate frost, ornaments and snowflakes. |
| `"midnight"` | Midnight Christmas | Night skating rink, snowy lantern, warm illuminated title text, bright jewel-tone baubles. |
| `"nordic"` | Nordic Christmas | Cream and muted sage, frosted window, a natural frosted tree, restrained wooden and matte ornaments. |

## Examples

### Change everything to Nordic

```javascript
K2Christmas.enable({ theme: "nordic" });
```

### Only a snow-covered background, leave View Headers unchanged

```javascript
K2Christmas.enable({
    theme: "winter",
    background: true,
    viewHeaders: false,
    snow: true
});
```

### Original page backdrop, taller festive headers, no snowfall

```javascript
K2Christmas.enable({
    theme: "midnight",
    background: false,
    viewHeaders: true,
    headerHeight: 48,
    decorations: true,
    snow: false
});
```

### Native header height and subtle seasonal color

```javascript
K2Christmas.enable({
    theme: "nordic",
    headerHeight: null,
    decorations: false,
    snow: false
});
```

## Runtime control and diagnostics

```javascript
K2Christmas.disable();       // Remove visual changes, styles, snow and observers.
K2Christmas.refresh();       // Re-check views and dimensions if enabled.
K2Christmas.getStatus();     // Diagnostic object.
K2Christmas.version;         // Current build version.
K2Christmas.themes;          // Four supported theme keys.
```

A sample K2 5.9.1 form with one Item View, one List View, and a headerless footer
typically reports:

```javascript
{
    version: "1.0.0",
    enabled: true,
    pending: false,
    theme: "classic",
    formCount: 1,
    decoratedHeaders: 2,
    headerArtworkApplied: 2,
    headerArtworkWidths: [246, 246], // depends on actual available width
    headerHeights: [48, 48],         // measured values, may differ for other Style Profiles
    headerlessViews: 1,
    backgroundApplied: true,
    snowApplied: true
}
```

`decoratedHeaders` counts colored header surfaces, while `headerArtworkApplied`
counts headers with nonzero artwork width. A very long title or narrow header may
intentionally report zero artwork width to avoid covering native controls.
`snowApplied` indicates the snow layer exists, not that every particle is visible.
Reduced-motion preferences result in static particles.

## Style Profile and scope

The extension does not edit the saved Style Profile. It overrides only three observed
tokens on the header itself:

- `--view-header-background-color`
- `--view-header-text-color`
- `--view-expansion-icon-base-color`

It styles the confirmed outer header shells when headerHeight is selected and adds
the Midnight title glow. No font size/family, SmartObjects, K2 Rules, form control
settings, button behavior, grid data, toolbar, form paper token,
`--page-background-color`, or `--form-background-color` is changed.

Headerless Views are excluded; decoration is drawn as backgrounds on existing
header wrappers, not inserted within their clickable content. Snow is non-interactive
and clipped outside the visible paper/form rectangle.

The module is opt-in per form/page runtime document. Removing its Literal Data Label
and reloading the page prevents initialization. There is no automatic holiday schedule,
and loading the JS alone does not start the extension.
