<p align="center"><img src="icons/icon128.png" width="96" alt="Add-on Stats logo"></p>

<h1 align="center">Add-on Stats for Partner Center</h1>

<p align="center"><b>Users, live version and version in review for all your extensions,<br>right in the Microsoft Edge overview of Partner Center.</b></p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/emockpbcehncokmhjimmbkefnkobcfce"><img alt="Chrome Web Store" src="https://img.shields.io/badge/Chrome%20Web%20Store-Install-4285F4?logo=googlechrome&logoColor=white"></a>
  <a href="https://microsoftedge.microsoft.com/addons/detail/addon-stats-for-partner-/dcefagaenhnghdmdpjagdalgnagkdjob"><img alt="Microsoft Edge Add-ons" src="https://img.shields.io/badge/Edge%20Add--ons-Install-0078D4?logo=microsoftedge&logoColor=white"></a>
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-34A853">
  <a href="https://github.com/exUs541/Add-on-Stats/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/exUs541/Add-on-Stats/actions/workflows/ci.yml/badge.svg"></a>
</p>

<p align="center"><img src="store-assets/screenshots/screenshot-1-overview.png" alt="Partner Center overview with the added Users and Versions columns (sample data)" width="760"></p>

Adds two columns to the Microsoft Edge extension overview in Partner Center:

- **Users**: the install count the public Edge Add-ons store reports.
- **Versions**: live, in review, and unsubmitted draft versions.

## Install (unpacked)

1. Open `edge://extensions` (or `brave://extensions`, `chrome://extensions`).
2. Turn on developer mode and choose "Load unpacked".
3. Select this folder.
4. Reload https://partner.microsoft.com/dashboard/microsoftedge/overview

## How it works

Versions come from the same Partner Center endpoints the dashboard uses, with
your existing sign-in. They are not a documented API and may change.
The user count comes from the public store listing.

The last loaded values are saved in `chrome.storage.local` and shown right away.
Every page load fetches them again and replaces them. If a refresh fails, the
saved values stay, dimmed, with the reason in the tooltip. Nothing is sent
anywhere else.

## Tests

    node --test tests/*.test.mjs

## Releases

Raising `version` in `manifest.json` on `main` publishes to Microsoft Edge Add-ons and the
Chrome Web Store, see
[.github/RELEASING.md](.github/RELEASING.md). Store texts and images are in
[store-assets](store-assets/listing.md).

## License

CC BY-NC 4.0, see [LICENSE](LICENSE). Commercial use only by prior agreement.
