import { tapAt } from './gestures';

/** Fraction of screen height where the screen title sits: above every input, below the status bar. */
const HEADER_TAP_HEIGHT_RATIO = 0.12;

/**
 * Closes the on-screen keyboard.
 *
 * Android: driver.hideKeyboard() is reliable.
 * iOS: XCTest cannot dismiss the keyboard for React Native inputs without a Done key, and tapping
 * the middle of the screen can land on another input and reopen it. Tap the header instead.
 *
 * @throws Error if the keyboard is still shown afterwards.
 */
export async function dismissKeyboard(): Promise<void> {
  if (!(await driver.isKeyboardShown())) {
    return;
  }
  if (driver.isAndroid) {
    await driver.hideKeyboard();
  } else {
    const { width, height } = await driver.getWindowSize();
    await tapAt({ x: width / 2, y: height * HEADER_TAP_HEIGHT_RATIO });
  }
  if (await driver.isKeyboardShown()) {
    throw new Error('Keyboard is still shown after trying to dismiss it');
  }
}
