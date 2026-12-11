/**
 * Small helpers that hide Android/iOS differences from screens and specs.
 */

/** Picks the value for the platform of the current session. */
export function byPlatform<T>(values: { android: T; ios: T }): T {
  return driver.isAndroid ? values.android : values.ios;
}

/**
 * Selector for an element by its exact visible text.
 * Use only when the app has no accessibility id for the element.
 */
export function textSelector(text: string): string {
  return byPlatform({
    android: `android=new UiSelector().text("${text}")`,
    ios: `-ios predicate string:label == "${text}" OR value == "${text}"`,
  });
}
