# Local or on-premises IIS installation

**Target:** a non-production Nintex Automation (K2) environment (visually tested with
K2 5.9.1 Runtime and a Style Profile). Local server testing of the release candidate was successful. Confirm static delivery
and the Data Label loader in each target environment. There is no server-side
module, database script, K2 installer, or runtime dependency to install.

## 1. Choose the deployment URL

Use an existing authorized static-content location on the same HTTPS origin as
the SmartForms Runtime where possible. The examples below use:

```text
K2 site:   https://k2.example.com
URL:       https://k2.example.com/extensions/k2-christmas/
Disk:      C:\K2Extensions\Public\k2-christmas\
```

These are examples, not paths created by the K2 installer. Use the actual K2 HTTPS
hostname and site. If an approved static extension location already exists, reuse it
and change the Data Label URL accordingly.

## 2. Publish just the static files

From the server release ZIP, extract the `k2-christmas` folder into
`C:\K2Extensions\Public\`. It contains:

- `K2Christmas.v1.0.0.js` — the one required runtime asset.
- `smoke-test.html` — optional local test page; remove it before a production rollout.
- `SHA256SUMS.txt` — optional integrity check; it can also be kept offline.

If publishing manually from the GitHub repository, use the same files in `dist/`.

Do **not** overwrite vendor-managed K2 application files, and do not change any
K2 web.config, database, SmartObject or service configuration.

## 3. Map the static folder in IIS Manager

1. Open IIS Manager on the authorized test server.
2. Select the actual IIS website whose binding serves the K2 Runtime.
3. If an appropriate `extensions` virtual directory already exists, verify its
   physical path and put the `k2-christmas` folder there. Do not replace that mapping.
4. Otherwise, at the selected site root, choose **Add Virtual Directory...**.
   Set Alias to `extensions` and Physical path to `C:\K2Extensions\Public`.
   This directory must contain only content intended to be served.
5. Use your environment's normal site authorization and read permissions. The
   web-serving identity needs read access to the published assets. Do not grant
   broad write permissions or relax authentication or TLS to make the module work.
6. Confirm that Static Content serving is available in the selected site and the JS
   MIME type is correct. Keep directory browsing disabled.

Microsoft reference: [IIS Virtual Directory configuration](https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/sites/site/application/virtualdirectory).

## 4. Verify the server asset and optional smoke test

Open the actual URL in your signed-in browser:

```text
https://k2.example.com/extensions/k2-christmas/K2Christmas.v1.0.0.js
```

The response should be HTTP 200 and JavaScript content, not a sign-in page,
redirect loop, HTTP 404, or HTML error. In DevTools Network verify the actual URL and
JavaScript content type such as `application/javascript` or `text/javascript`.

For the server release ZIP, a non-modifying PowerShell check is included:

```powershell
.\Test-Server.ps1 -BaseUrl "https://k2.example.com/extensions/k2-christmas"
```

If the approved site uses Windows Integrated Authentication and your account has access,
the script supports the optional `-UseDefaultCredentials` switch. If access is only
available via the signed-in browser session, verify in that browser instead. The
script retrieves the file and verifies SHA-256 without changing IIS.

Then open:

```text
https://k2.example.com/extensions/k2-christmas/smoke-test.html
```

The smoke test is a miniature independent form fixture, not the K2 Runtime. It checks
static delivery, module loading, theme switching, height selection, header discovery,
and enable/disable. Inspect Console for errors. It does not prove compatibility with
K2 rules or controls; that is step 5.

## 5. Activate on the K2 test form

1. Open the test SmartForm in Designer.
2. Add one Data Label on the form or a suitable view. Enable its Literal property.
3. Paste the contents of `examples/data-label.html` (repository) or
   `DataLabel_Example.html` (server ZIP). Replace the script URL only if your site
   uses a different static path. Pick the configuration values.
4. Save/check in/deploy the test form using your existing governance process.
5. Open the form in Runtime. In Console run:

```javascript
K2Christmas.getStatus();
```

The test form should report two decorated headers and at least one headerless view.
The new script version must match the expected version. Re-open or reload the form
when switching to a different module version; a pre-existing global instance is
deliberately not overwritten.

See [Configuration](CONFIGURATION.md) and [Server test plan](SERVER_TEST_PLAN.md).

## 6. Disable and remove

- Immediate runtime rollback without reloading: `K2Christmas.disable()`.
- Permanent per-form removal: delete the dedicated Data Label or disable its Literal
  property, follow the normal form deployment process, and reload the Runtime tab.
- Leave the static asset in place if other test forms are using it. Remove or archive
  it only when no consumer needs it. Remove a dedicated IIS mapping only after
  confirming nothing else uses it.

No schedule is installed. Regular project/server governance applies.

## Troubleshooting

| Finding | Check |
|---|---|
| `K2Christmas` is undefined | Data Label Literal behavior; URL; HTTP response; blocked scripts or Console error. |
| JS request returns HTML/redirect/404 | Correct same-origin URL, existing virtual directory, authentication, file name, site binding. |
| JS loads but form is unchanged | The file is inert until `enable()`; check loader execution, `getStatus()`, and active form DOM. |
| `decoratedHeaders = 0` | Verify `viewHeaders`, native formSelector, and actual K2 DOM. |
| Colored header but no ornaments | Check `decorations` and `headerArtworkWidths`. Very narrow headers/long titles intentionally hide artwork. |
| Snow is missing | Check `snow`, browser reduced-motion setting, full-width form paper, or safe clipping. |
| Styles are blocked | Inspect the target environment's CSP and browser Console. Do not weaken security policy blindly. Ask the responsible administrator to review/approve the extension or choose a permitted integration route. |

For a strict Content Security Policy, the existing environment may need approval for
the script, runtime-injected CSS, data-URI images, and the chosen Data Label loader.
The project does not alter any CSP, authentication settings, or browser security policy.
