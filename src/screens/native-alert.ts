import { byPlatform } from '../helpers/platform';
import { Timeouts } from '../helpers/timeouts';

// Android dialogs have no accessibility ids. The demo app's React Native alert uses an AndroidX
// title id; the platform id is kept as a fallback for apps on the framework AlertDialog.
const ANDROID_TITLE = '//*[@resource-id="com.wdiodemoapp:id/alert_title" or @resource-id="android:id/alertTitle"]';
const ANDROID_MESSAGE = '//*[@resource-id="android:id/message"]';
// Android renders alert button labels in upper case.
const ANDROID_OK_BUTTON = '//android.widget.Button[@text="OK"]';
const IOS_ALERT = '-ios predicate string:type == "XCUIElementTypeAlert"';

/**
 * React Native's Alert.alert() becomes a native dialog: UIAlertController on iOS,
 * AlertDialog on Android. They need different handling, hidden behind one API.
 */
class NativeAlert {
  private get marker() {
    return $(byPlatform({ android: ANDROID_TITLE, ios: IOS_ALERT }));
  }

  async waitForShown(): Promise<void> {
    await this.marker.waitForDisplayed({ timeout: Timeouts.ALERT });
  }

  async isShown(): Promise<boolean> {
    return this.marker.isDisplayed();
  }

  /** Title and message joined by a newline, the same shape on both platforms. */
  async text(): Promise<string> {
    await this.waitForShown();
    if (driver.isIOS) {
      return driver.getAlertText();
    }
    const title: string = await $(ANDROID_TITLE).getText();
    const message: string = await $(ANDROID_MESSAGE).getText();
    return `${title}\n${message}`;
  }

  async accept(): Promise<void> {
    if (driver.isIOS) {
      await driver.acceptAlert();
      return;
    }
    await $(ANDROID_OK_BUTTON).click();
  }
}

export default new NativeAlert();
