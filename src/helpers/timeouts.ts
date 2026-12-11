/** Every wait in the framework comes from here: no magic numbers in screens or specs. */
export const Timeouts = {
  /** Default wait for an element to appear. */
  ELEMENT: 15_000,
  /** First screen after a cold app launch (emulators in CI can be slow). */
  APP_LAUNCH: 45_000,
  /** Native alert after a form submit. */
  ALERT: 10_000,
  /** One mocha test, including retries of waits inside it. */
  TEST: 120_000,
  /** Opening a session: installing the app and starting the driver. */
  SESSION: 180_000,
} as const;

/** Swipe tuning, kept here so gestures behave the same everywhere. */
export const Gesture = {
  SWIPE_DURATION_MS: 500,
  PRESS_PAUSE_MS: 100,
  MAX_SWIPES_TO_FIND: 3,
} as const;
