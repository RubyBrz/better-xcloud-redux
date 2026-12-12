# Better xCloud Redux

[![Latest release](https://img.shields.io/github/v/release/RubyBrz/better-xcloud-redux?label=version)](https://github.com/RubyBrz/better-xcloud-redux/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

An **unofficial, non-profit** alternative to [Better xCloud](https://github.com/redphx/better-xcloud), adapted to the **new Xbox Cloud Gaming interface** (`play.xbox.com`).

> [!IMPORTANT]
> **This project is not the original Better xCloud and is not affiliated with its author.**
> It is a stopgap based on Better xCloud v6.7.13 by [redphx](https://github.com/redphx) (MIT license), made so it can keep being used on the new interface.
> Once the original project supports the new interface, **please use the original** and support its author.
> Please **do not report Redux bugs in the original repository**: report them [here](https://github.com/RubyBrz/better-xcloud-redux/issues) instead.

## Features

- Compatible with the new Xbox interface.
- Selectable loading animations (original xCloud, without "XBOX", and with "XBOX").
- Improved mouse & keyboard to controller emulation for racing games.
- Redesigned interface.
- Better language support.
- Shortcut to open the panel while playing.
- Repositioned stats bar with an improved design.
- And more: the rest of Better xCloud v6.7.13's features are still included.

<table>
  <tr>
    <td valign="top"><img width="400" alt="1" src="docs/img/1.jpeg" /></td>
    <td valign="top"><img width="400" alt="2" src="docs/img/2.jpeg" /></td>
  </tr>
  <tr>
    <td valign="top"><img width="400" alt="3" src="docs/img/3.jpeg" /></td>
    <td valign="top"><img width="400" alt="4" src="docs/img/4.jpeg" /></td>
  </tr>
</table>

## Installation

1. Install a userscript manager in your browser, such as [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open the install link and confirm:

   **[Install Better xCloud Redux](https://github.com/RubyBrz/better-xcloud-redux/releases/latest/download/better-xcloud-redux.user.js)**

3. Go to [play.xbox.com](https://play.xbox.com) and look for the **BX** button to open the settings.

> [!WARNING]
> If you have the original Better xCloud installed, **disable it** while using this script. Running both at the same time causes conflicts.

## Updates

- When a new version is available, the settings icon shows an animated **download arrow**. Clicking it opens the [latest release page](https://github.com/RubyBrz/better-xcloud-redux/releases/latest) on GitHub, where you can download the update.
- Your userscript manager can also update the script on its own (the script declares an `@updateURL`).
- Technical note: `play.xbox.com` blocks connections to GitHub through its Content Security Policy (CSP), so the in-page notice may not appear there. Your userscript manager's own update check still works, and you can also watch the [Releases](https://github.com/RubyBrz/better-xcloud-redux/releases) page.

## Reporting issues

Open an [issue](https://github.com/RubyBrz/better-xcloud-redux/issues) with your browser, device, script version and, if possible, the console errors (F12).

## Credits

- **[redphx](https://github.com/redphx)** - author of [Better xCloud](https://github.com/redphx/better-xcloud), the base of this project. If you like their work, support them: [redphx on Ko-fi](https://ko-fi.com/redphx).
- [Phosphor Icons](https://phosphoricons.com) - icons.
- [PromptFont](https://shinmera.com/promptfont) by Yukari "Shinmera" Hafner - button icon font (SIL OFL 1.1).
- More details in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Disclaimer

- Use it at your own risk.
- This project is **not affiliated with Microsoft or Xbox**. Xbox, its logo and related images or animations are trademarks and/or property of their respective owners.
- Like the original, the script reads some public data (for example, the local co-op games list) from the original Better xCloud repository.

## License

[MIT](LICENSE). It keeps the copyright notices of Better xCloud (redphx) and Phosphor Icons, in addition to this project's.
