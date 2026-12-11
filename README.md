# Mobile automation framework

A personal project: an Appium + WebdriverIO framework in TypeScript that runs the same tests on
an **Android emulator** and an **iOS simulator**, locally and in **GitHub Actions**.

It tests the open-source [WebdriverIO native demo app](https://github.com/webdriverio/native-demo-app),
a React Native app with login, sign-up, forms and swipe screens.

## Stack

| Part | Tool |
|---|---|
| Driver | Appium 3 with UiAutomator2 (Android) and XCUITest (iOS) |
| Test runner | WebdriverIO 9 + Mocha, TypeScript |
| Reports | Allure, spec reporter, video, screenshots and device logs on failure |
| CI | GitHub Actions: Android emulator on Linux (KVM), iOS simulator on macOS |

## Layout

```
config/
  wdio.shared.conf.ts    settings for both platforms, failure artifacts (video, logs)
  wdio.android.conf.ts   Android capabilities
  wdio.ios.conf.ts       iOS capabilities
src/
  screens/               one class per screen; specs never touch selectors
    base.screen.ts       waitForShown() for every screen
    tab-bar.ts, login.screen.ts, forms.screen.ts, home.screen.ts, swipe.screen.ts
    native-alert.ts      one API over iOS and Android native dialogs
  helpers/
    timeouts.ts          every timeout in one place
    platform.ts          byPlatform(), text selectors per platform
    gestures.ts          W3C pointer taps and swipes, swipeUntilDisplayed()
    keyboard.ts          dismissKeyboard() that works on both platforms
  data/
    strings.ts           text the app shows, for assertions
    users.ts             a fresh user per test, no stored credentials
test/specs/
  smoke/                 run on every PR
  regression/            run on main, nightly and on demand
scripts/download-apps.sh fetches the demo app builds into apps/
.github/workflows/mobile-e2e.yml
```

The flow is always **spec → screen object → helpers → Appium**. Specs read like test cases;
selectors live only in screen objects; waits and timeouts live only in helpers.

## Design decisions

- **Accessibility ids first.** React Native's `testID` gives the same id on both platforms, so one
  screen object serves Android and iOS. Platform-specific selectors (`byPlatform`) only where needed;
  XPath only for Android system dialogs, which have no ids.
- **No sleeps.** Every wait is an explicit `waitForDisplayed` with a timeout from `timeouts.ts`.
- **Isolated data.** Each test creates its own user (`newUser()`), and `noReset: false` gives a fresh
  app per session, so tests don't depend on order.
- **Debuggable failures.** On failure the run saves a screenshot, the screen recording and logcat /
  syslog into `reports/` and attaches them to Allure. In CI it also prints the page source to the log.
- **Flaky tests are tracked, not hidden.** One spec retry in CI only. Anything that passes on retry
  goes on a list to fix.
- **CI speed.** PRs run the smoke suite for fast feedback; pushes to `main`, the nightly schedule and
  manual runs run everything. (On a private repo, macOS minutes cost ~10x Linux, so you'd keep iOS
  to smoke on PRs.)

## Setup on a Mac

You need about 25 GB of disk for Xcode and the Android SDK.

1. **Node 22**: install from [nodejs.org](https://nodejs.org) or with `nvm install 22`.
2. **Java 17**: for example [Temurin 17](https://adoptium.net). Check with `java -version`.
3. **Android**: install [Android Studio](https://developer.android.com/studio). In *Device Manager*,
   create a Pixel emulator with API 34 and start it. Then add to `~/.zshrc`:
   ```bash
   export ANDROID_HOME="$HOME/Library/Android/sdk"
   export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator"
   ```
4. **iOS**: install Xcode from the App Store, open it once to accept the licence and install an iOS
   simulator, then run `sudo xcode-select -s /Applications/Xcode.app`.
   For iOS screen recordings, also install `ffmpeg`.
5. In this folder:
   ```bash
   npm install
   npm run drivers:android
   npm run drivers:ios
   npm run apps:download
   ```
6. Check the setup: `npm run doctor:android` and `npm run doctor:ios`.

## Running

```bash
npm run test:android:smoke     # emulator must be running (adb devices)
npm run test:android
npm run test:ios:smoke         # boots the simulator named in IOS_DEVICE (default iPhone 16)
npm run test:ios
npm run report                 # opens the Allure report
```

Environment overrides: `ANDROID_APP`, `ANDROID_DEVICE`, `ANDROID_VERSION`, `IOS_APP`, `IOS_DEVICE`,
`IOS_VERSION`.

## First run: check the selectors

The selectors match the demo app's published test ids, but this project has not been run against
the latest app build yet. Before the first run, open the app in
[Appium Inspector](https://github.com/appium/appium-inspector) and confirm:

- the tab bar (`~Home`, `~Login`, `~Forms`, `~Swipe`) and screen ids (`~Login-screen`, …)
- the validation messages in `src/data/strings.ts`
- the Android alert resource ids in `src/screens/native-alert.ts`

## Known issues

| Test | Platform | Status |
|---|---|---|
| Sign up › signs up a new user | iOS | Quarantined (skipped on iOS). In CI the page source at failure shows the password field with 1 character and "Confirm password" empty after typing, so the form fails validation. Suspected cause: iOS password AutoFill on a form with two secure fields. Next step: reproduce on a local simulator with AutoFill off. Passes on Android. |

## CI

`.github/workflows/mobile-e2e.yml` downloads the app once, then runs an Android job (emulator with a
cached AVD snapshot) and an iOS job (simulator on `macos-15`). Reports, videos and logs are
uploaded as artifacts on every run. After the first `npm install`, commit `package-lock.json`.

## Next steps

- Real devices nightly through a device cloud (BrowserStack, Sauce Labs or AWS Device Farm), with the
  device list as a job matrix.
- Detox version of the login test, to compare gray-box and black-box approaches.
- `web/`: Playwright TypeScript tests for a web journey.
- `api/`: a Postman collection run with Newman in the same workflow.
- `perf/`: a k6 script with p95 latency thresholds.
