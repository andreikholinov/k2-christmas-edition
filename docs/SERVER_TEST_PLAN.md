# Local server acceptance test

Test in a non-production K2 environment first. Record server/environment, K2
version, Style Profile, browser and date. The community release is independently
maintained and is not a Nintex product update.

| # | Check | Expected result | Result |
|---|---|---|---|
| 1 | GET versioned JS via same-origin HTTPS/static path | HTTP 200, JS content, expected SHA-256. | ☐ |
| 2 | Open optional standalone smoke-test page | Module loads, 2 headers and 1 headerless fixture, no uncaught errors. | ☐ |
| 3 | Create Literal Data Label on the test SmartForm | Module loads with intended version and settings. | ☐ |
| 4 | Classic / Winter / Midnight / Nordic | All approved backgrounds, matching header palettes/artwork. | ☐ |
| 5 | 48 px default header height | Both header shells expand; native title and Collapse remain centered. | ☐ |
| 6 | `headerHeight: null` | Native Style Profile height restored. | ☐ |
| 7 | Toggle background, headers, decoration and snow | Settings apply independently as documented. | ☐ |
| 8 | Footer View with hidden header | Footer is unchanged; no unwanted header appears. | ☐ |
| 9 | Item View Collapse / Expand and keyboard focus | Native action, hit area, focus and layout still work. | ☐ |
| 10 | List View Collapse / Expand and Refresh | No lost data, no broken grid layout. Check fixed-height grids too. | ☐ |
| 11 | Text input, dropdown, calendar, link, selection, buttons | Underlying K2 controls work as before. | ☐ |
| 12 | Change theme without reload | One stylesheet and snow layer; no duplicate artwork. | ☐ |
| 13 | Resize / scroll / narrow title | Snow stays outside form paper, header art shrinks if needed. | ☐ |
| 14 | Reduced-motion preference | Snow is static; no animated falling particles. | ☐ |
| 15 | `K2Christmas.disable()` | Original profile appearance and header height immediately restored. | ☐ |
| 16 | Disable/deactivate Literal, reload | No extension initialization or seasonal artwork. | ☐ |

Record issues, diagnostics, screenshots and browser Console errors before moving to
a production or public stable release. Do not declare other K2 versions supported
until tested.

## Troubleshooting snapshot

```javascript
console.log(K2Christmas.getStatus());
```

The status object contains layout and options only (no business data). Capture a
screen recording or screenshot showing expected behavior if possible; avoid
production data, URLs, usernames or credentials in public GitHub issues.
