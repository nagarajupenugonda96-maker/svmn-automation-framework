import { byPlatform } from '../helpers/platform';
import { Timeouts } from '../helpers/timeouts';

// Android dialogs have no accessibility ids, and the resource id is prefixed with "android:"
// or the app package depending on the dialog theme, so XPath with contains() is the fallback.
const ANDROID_TITLE = '//*[contains(@resource-id, "id/alertTitle")]';
const ANDROID_MESSAGE = '//*[contains(@resource-id, "id/message")]';
const ANDROID_OK_BUTTON = '//*[contains(@resource-id, "id/button1")]';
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
