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
- **Lite version** with lighter defaults for low-end devices.
- **Android apps (APK)** for the Normal and Lite versions.
- Customizable on-screen touch controls (beta): resize and reposition each button with "Edit touch controls".
- "Camera control without right stick": swipe the screen to move the camera, like in mobile games.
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

### Userscript (browser)

1. Install a userscript manager in your browser, such as [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open one of the install links and confirm:

   - **[Install Better xCloud Redux](https://github.com/RubyBrz/better-xcloud-redux/releases/latest/download/better-xcloud-redux.user.js)** (Standard)
   - **[Install Better xCloud Redux Lite](https://github.com/RubyBrz/better-xcloud-redux/releases/latest/download/better-xcloud-redux-lite.user.js)** (Lite)

3. Go to [play.xbox.com](https://play.xbox.com) and look for the **BX** button to open the settings.

> [!WARNING]
> If you have the original Better xCloud installed, **disable it** while using this script. Running both at the same time causes conflicts.
>
> Install **only one** of Standard or Lite. Running both at the same time also causes conflicts.

### Android app (APK)

1. Download the APK from the [latest release](https://github.com/RubyBrz/better-xcloud-redux/releases/latest) (Assets section):
   - **Normal:** `better-xcloud-redux-android-v1_1.apk`
   - **Lite:** `better-xcloud-lite-android-v1_1.apk`
2. Open the file and install it. You may need to allow installing apps from unknown sources.
3. Open the app. It already includes the script, so you don't need a browser or a userscript manager.

The Normal and Lite apps can be installed at the same time.

## Normal vs Lite

- **Lite defaults (script and APK):** no game art or rocket animation on the loading screen, the Xbox splash video is skipped, and blur effects are removed.
- **Lite APK only:** includes only Spanish, Portuguese (Brazil), Japanese, Simplified Chinese and Traditional Chinese, and only the loading animation without "XBOX". Smaller app size.
- All features are the same in both versions.

## Updates

- When a new version is available, the settings icon shows an animated **download arrow**. Clicking it opens the [latest release page](https://github.com/RubyBrz/better-xcloud-redux/releases/latest) on GitHub, where you can download the update.
- Your userscript manager can also update the script on its own (the script declares an `@updateURL`).
- **Android app:** updates are not automatic. Download the new APK from the [latest release](https://github.com/RubyBrz/better-xcloud-redux/releases/latest) and install it over the current one.
- Technical note: `play.xbox.com` blocks connections to GitHub through its Content Security Policy (CSP), so the in-page notice may not appear there. Your userscript manager's own update check still works, and you can also watch the [Releases](https://github.com/RubyBrz/better-xcloud-redux/releases) page.

## Reporting issues

Open an [issue](https://github.com/RubyBrz/better-xcloud-redux/issues) with your browser (or the APK type, Normal or Lite), device, script version and, if possible, the console errors (F12).

Please **do not attach log files, tokens, or screenshots of the "Payload" or "Response" tabs**: they can contain private account data.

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
