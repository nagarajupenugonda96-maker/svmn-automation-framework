import { tapAt } from './gestures';

/** Fraction of screen height for a header tap: below the status bar, above the form fields. */
const HEADER_TAP_HEIGHT_RATIO = 0.12;

/**
 * Closes the on-screen keyboard.
 *
 * Android: driver.hideKeyboard() is reliable.
 * iOS: XCTest cannot dismiss the keyboard for React Native inputs without a Done key, so tap
 * something that is not an input. Each screen knows what is safe to tap: pass its selector.
 * Without one, the header area is tapped, which is only safe on screens with no controls there
 * (on the Login screen it hits the Login / Sign up toggle).
 *
 * @throws Error if the keyboard is still shown afterwards.
 */
export async function dismissKeyboard(safeTapSelector?: string): Promise<void> {
  if (!(await driver.isKeyboardShown())) {
    return;
  }
  if (driver.isAndroid) {
    await driver.hideKeyboard();
  } else if (safeTapSelector) {
    await $(safeTapSelector).click();
  } else {
    const { width, height } = await driver.getWindowSize();
    await tapAt({ x: width / 2, y: height * HEADER_TAP_HEIGHT_RATIO });
  }
  if (await driver.isKeyboardShown()) {
    throw new Error('Keyboard is still shown after trying to dismiss it');
  }
}
