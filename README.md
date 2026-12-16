# Userscripts

A small collection of userscripts that each do one job on the web pages you
choose. Each one is published on [Greasy Fork](https://greasyfork.org/en/users/1660417-yyyyyyyan)
as it is released.

## Scripts

| Script | What it does | Where it runs | Install |
|---|---|---|---|
| [Google Direct Links](scripts/google-direct-links/README.md) | Copies the destination URL when you copy a search result link. | Google Search | Coming soon |
| [Per-Site Light/Dark Mode](scripts/per-site-light-dark-mode/README.md) | Asks each site for its own light or dark theme, remembered per site. | Every website | [Install][per-site] |
| [Reload Until](scripts/reload-until/README.md) | Reloads a page until something appears or disappears, then raises an alarm. | Every website | [Install][reload-until] |

A script's install link replaces "Coming soon" when it is released.

[per-site]: https://greasyfork.org/en/scripts/603623-per-site-light-dark-mode
[reload-until]: https://greasyfork.org/en/scripts/603643-reload-until

## Get a userscript manager

You need a userscript manager to run these scripts. Install one for your
browser:

- [Violentmonkey](https://violentmonkey.github.io/get-it/) for Chrome,
  Firefox and other browsers.
- [Tampermonkey](https://www.tampermonkey.net/) for Chrome, Firefox and other
  browsers.

If you use Chrome, also turn on user scripts for the manager:

1. Open `chrome://extensions`.
2. Select **Details** on your userscript manager.
3. Turn on **Allow User Scripts**.

Until you do, Chrome stops the manager from running any script.

## Install a script

1. Open the script's install link from the table above.
2. Select **Install this script** on the Greasy Fork page.
3. Confirm in the install tab your userscript manager opens.

Your userscript manager can check for updates and install them for you. Its
settings control how often it checks.

## Supported managers

These scripts are written and tested for Violentmonkey and Tampermonkey, in
Chrome and Firefox. Other managers may work, but they are not supported.

## Privacy

Scripts keep what they store on your device. A script makes no network
requests unless its row in [PRIVACY.md](PRIVACY.md) says so. That row also
says what the script stores and where. Each script's README lists what it can
access on a page.

## Get help

- To report a bug or ask for a feature, [open an issue](https://github.com/yyyyyyyan/userscripts/issues/new/choose).
- To give feedback on a script's Greasy Fork page, use the feedback tab there.
- To report a security problem, follow [SECURITY.md](SECURITY.md).
- To work on a script yourself, read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Every script is licensed under the GNU General Public License, version 3 or
later. The full text is in [COPYING](COPYING).
