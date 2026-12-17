# GitHub publication using GitHub Desktop

This repository is an independent community project distributed under the MIT
License. The release candidate was successfully tested on the author's local K2
server; the stable build retains the same runtime logic and assets.

## Before publishing

Review the repository for any confidential configuration, screenshots containing
non-demo data, and authorization to publish under your chosen account. Do not
include raw DOM captures or internal server addresses. Verify installation in
each target environment; other K2 versions have not been certified.

## 1. Create the local repository

In GitHub Desktop, sign in to your chosen account. Select **File → New repository**.

- Name: `k2-christmas-edition`
- Description: `A standalone Christmas decoration extension for Nintex Automation (K2) SmartForms.`
- Local path: choose a parent directory, such as `C:\GitHub`.
- Initialize this repository with a README: unchecked
- Git ignore: None
- License: None (the MIT LICENSE is already supplied)

Select **Create repository**. Choose **Repository → Show in Explorer** on Windows
to open the actual repository folder.

Extract the GitHub Source ZIP to a separate temporary folder. Copy the contents
of its `k2-christmas-edition` folder into the new repository folder (including
`.github`, `.gitignore` and `.gitattributes`). Never overwrite the `.git`
directory; it is created and maintained by GitHub Desktop. At the repository root,
you should see README.md, LICENSE, package.json, src, assets, dist, docs, examples,
scripts and tests, not another nested project directory.

## 2. Commit and publish

In GitHub Desktop, review the Changes list, keep all intended files selected and
commit them with summary `Release K2 Christmas Edition v1.0.0`.
Choose **Publish repository**. Confirm the correct name and account/organization.
For the intended public community release, uncheck **Keep this code private**
after reviewing publication permissions. Select **Publish Repository**.

If a repository with the same name already exists, do not overwrite or force push;
clone it first and reconcile its contents/history.

Choose **Repository → View on GitHub** to inspect the published README, source,
license, and built asset. The Actions workflow runs the reproducible build and
simulated lifecycle tests.

Official reference:
[Creating your first repository using GitHub Desktop](https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop).

## 3. Create the stable GitHub Release

On the published repository's GitHub web page:

1. Open **Releases → Draft a new release** (or **Create a new release**).
2. Create tag `v1.0.0` targeting the committed stable source on the default branch.
3. Release title: `K2 Christmas Edition v1.0.0`.
4. Paste the text from [RELEASE_NOTES.md](RELEASE_NOTES.md).
5. Attach the separately supplied server release ZIP and, optionally, the standalone
   `K2Christmas.v1.0.0.js` file. GitHub automatically provides source archives.
6. Leave pre-release unchecked. Publish the release and verify download links.

GitHub Desktop publishes the repository; release assets are uploaded in the web
interface. [GitHub Releases reference](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository).

Update announcement links only after the actual repository/release URLs are known.

## 4. Future changes

Set the version in package.json, update documentation and CHANGELOG, run
`npm run build` and `npm test` with Node.js 18+, remove superseded generated
artifacts that should no longer ship, then commit and push changes in Desktop.
Do not manually rename the versioned JS because the embedded version and loader
checks must agree. Tag each tested release separately.
