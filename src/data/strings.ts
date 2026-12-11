/**
 * Text the app shows to users. Specs compare against these constants, never inline strings,
 * so a copy change is fixed in one place.
 */
export const Strings = {
  LOGIN_SUCCESS_TITLE: 'Success',
  LOGIN_SUCCESS_MESSAGE: 'You are logged in!',
  SIGN_UP_SUCCESS_TITLE: 'Signed Up!',
  SIGN_UP_SUCCESS_MESSAGE: 'You successfully signed up!',
  INVALID_EMAIL_ERROR: 'Please enter a valid email address',
  SHORT_PASSWORD_ERROR: 'Please enter at least 8 characters',
  SWITCH_OFF_HINT: 'Click to turn the switch ON',
  SWITCH_ON_HINT: 'Click to turn the switch OFF',
} as const;
