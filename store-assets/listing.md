# Add-on Stats for Partner Center – store listing

Copy-paste values for both stores. The same package, `add-on-stats-1.0.0.zip`,
goes to Microsoft Edge Add-ons (sections below) and to the
[Chrome Web Store](#chrome-web-store).

## Name and short description

Both come from the package (`manifest.json`), do not enter them by hand.

- Name: `Add-on Stats for Partner Center`
- Short description: `Shows users, live version and version in review for your extensions on the Edge overview in Partner Center.`

## Availability

| Field | Value |
|---|---|
| Visibility | Public |
| Markets | All |

## Properties

| Field | Value |
|---|---|
| Category | Developer tools |
| Privacy policy URL | `https://exus541.github.io/portfolio/privacy.html#extensions` |
| Website | `https://exus541.github.io/portfolio/` |
| Support contact | `exus541@gmail.com` |
| Mature content | No |

## Privacy

**Single purpose**

```
Show the user count, live version, version in review and unsubmitted draft version of the signed-in developer's own extensions on the Microsoft Edge overview page in Partner Center.
```

**Justification: storage**

```
Saves the last loaded user count and version numbers on the device, so they appear immediately when the overview page is opened again, before they are refreshed.
```

**Justification: host permission https://microsoftedge.microsoft.com/addons/***

```
Reads the public user count of each of the developer's extensions from the Edge Add-ons store. Only the public store ID of the extension is sent, without cookies.
```

**Justification: content script on partner.microsoft.com**

```
Adds two columns to the Edge extension overview table and reads the version numbers from the same Partner Center pages the dashboard uses, with the developer's existing sign-in. Nothing is changed or submitted.
```

- Remote code: **No**
- Data usage: **no data is collected or transmitted to the developer**, leave all data types unchecked and accept the three disclosures.

## Store listing (English)

**Description**

```
Publishing more than one Edge extension? Add-on Stats puts the numbers you keep looking up right into your Partner Center overview, so you no longer have to open every product and the store one by one.

WHAT YOU SEE FOR EACH EXTENSION
• Users: the install count the public Edge Add-ons store reports.
• Live: the version people get right now.
• In review: the version Microsoft is currently checking.
• Draft: a version you have uploaded but not submitted yet.

NO WAITING ON EMPTY COLUMNS
The last values are shown as soon as the page opens. They are refreshed on every visit. If a refresh fails, the old values stay visible, dimmed, with the reason in a tooltip.

HOW TO USE IT
1. Install the extension.
2. Sign in to Partner Center and open the Microsoft Edge overview.
3. Two new columns appear: Users and Versions. That is all, there is nothing to set up.

PRIVATE BY DESIGN
• No account, no ads, no analytics, no servers of our own.
• Values are saved only in your browser.
• Read only: the extension never changes, submits or publishes anything.

GOOD TO KNOW
• It works on the Microsoft Edge extension overview in Partner Center. Other dashboards are not changed.
• Versions are read from the interface the dashboard itself uses, which is not a documented API. If Microsoft changes Partner Center, an update may be needed.

Add-on Stats is an independent tool and is not affiliated with, endorsed by or sponsored by Microsoft. Microsoft, Microsoft Edge and Partner Center are trademarks of the Microsoft group of companies.
```

**Search terms** (7 of 7, 19 of 21 words)

```
partner center
edge add-ons stats
extension user count
extension version status
extension in review
add-on developer tools
extension dashboard
```

**Images**

| Field | File |
|---|---|
| Logo | `brand/logo-300x300.png` |
| Small promotional tile | `promo-small-440x280.png` |
| Large promotional tile | `promo-large-1400x560.png` |
| Screenshots (in order) | `screenshots/screenshot-1-overview.png`, `-2-versions.png`, `-3-light.png` |

## Notes for certification

```
The extension only acts on the Microsoft Edge overview in Partner Center (https://partner.microsoft.com/dashboard/microsoftedge/overview). To test it, sign in with any Partner Center account that has at least one Edge extension. Two columns, "Users" and "Versions", appear after the "Status" column. No configuration and no separate test account are needed. The extension only reads data and changes nothing in the account.
```

## Chrome Web Store

New item: [Developer Dashboard](https://chrome.google.com/webstore/devconsole) >
**New item** > upload `add-on-stats-1.0.0.zip`. Name and summary come from the
package. All files are in `store-assets/` (the icon is in `icons/`).

### Store listing

**Description**

```
Publishing more than one Edge extension? Add-on Stats puts the numbers you keep looking up right into your Partner Center overview, so you no longer have to open every product and the store one by one.

WHAT YOU SEE FOR EACH EXTENSION
• Users: the install count the public Edge Add-ons store reports.
• Live: the version people get right now.
• In review: the version Microsoft is currently checking.
• Draft: a version you have uploaded but not submitted yet.

NO WAITING ON EMPTY COLUMNS
The last values are shown as soon as the page opens. They are refreshed on every visit. If a refresh fails, the old values stay visible, dimmed, with the reason in a tooltip.

HOW TO USE IT
1. Install the extension in Chrome or Edge.
2. Sign in to Partner Center and open the Microsoft Edge overview.
3. Two new columns appear: Users and Versions. That is all, there is nothing to set up.

PRIVATE BY DESIGN
• No account, no ads, no analytics, no servers of our own.
• Values are saved only in your browser.
• Read only: the extension never changes, submits or publishes anything.

GOOD TO KNOW
• It works on the Microsoft Edge extension overview in Partner Center. Other dashboards are not changed.
• Versions are read from the interface the dashboard itself uses, which is not a documented API. If Microsoft changes Partner Center, an update may be needed.

Add-on Stats is an independent tool and is not affiliated with, endorsed by or sponsored by Microsoft. Microsoft, Microsoft Edge and Partner Center are trademarks of the Microsoft group of companies.
```

| Field | Value |
|---|---|
| Category | Developer Tools |
| Language | English |
| Store icon | `icons/icon128.png` |
| Screenshots (in order) | `screenshots/screenshot-1-overview.png`, `-2-versions.png`, `-3-light.png` |
| Small promo tile | `promo-small-440x280.png` |
| Marquee promo tile | `promo-large-1400x560.png` |
| Mature content | No |

**Homepage URL** and **Support URL**

```
https://exus541.github.io/portfolio/
```

### Privacy

**Single purpose description**

```
Show the user count, live version, version in review and unsubmitted draft version of the signed-in developer's own extensions on the Microsoft Edge overview page in Partner Center.
```

**storage justification**

```
Saves the last loaded user count and version numbers on the device, so they appear immediately when the overview page is opened again, before they are refreshed.
```

**Host permission justification**

```
partner.microsoft.com: adds two columns to the Edge extension overview table and reads the version numbers from the same pages the dashboard uses, with the developer's existing sign-in. Nothing is changed or submitted.

microsoftedge.microsoft.com/addons/*: reads the public user count of each of the developer's extensions from the Edge Add-ons store. Only the public store ID of the extension is sent, without cookies.
```

| Field | Value |
|---|---|
| Are you using remote code? | No |
| Data usage | Check no data type |
| The three disclosures | Accept all three |

**Privacy policy URL**

```
https://exus541.github.io/portfolio/privacy.html#extensions
```

### Distribution

| Field | Value |
|---|---|
| Payments | Free of charge |
| Visibility | Public |
| Regions | All regions |

### Test instructions

```
The extension only acts on the Microsoft Edge overview in Partner Center (https://partner.microsoft.com/dashboard/microsoftedge/overview). To test it, sign in with any Partner Center account that has at least one Edge extension. Two columns, "Users" and "Versions", appear after the "Status" column. No configuration and no separate test account are needed. The extension only reads data and changes nothing in the account.
```

After saving, press **Submit for review**.

## Privacy page update (do before submitting)

`portfolio/privacy.html`, section "Browser extensions": add the name to the list
in the first paragraph and add this table row.

```html
<tr><td><strong>Add-on Stats for Partner Center</strong></td><td>partner.microsoft.com</td><td>Shows user counts and version numbers for your own extensions, using your existing sign-in. To get the user count it asks the Edge Add-ons store with the public ID of each extension, without cookies. The last values are saved in your browser. Nothing goes to me.</td></tr>
```
