import { swipeUntilDisplayed } from '../helpers/gestures';
import { textSelector } from '../helpers/platform';
import { Timeouts } from '../helpers/timeouts';
import { BaseScreen } from './base.screen';

const SCREEN = '~Login-screen';
const LOGIN_BUTTON = '~button-LOGIN';
const SIGN_UP_BUTTON = '~button-SIGN UP';

/**
 * Login and sign-up forms. The same accessibility ids work on Android and iOS
 * because the React Native app sets testID on each element.
 */
class LoginScreen extends BaseScreen {
  constructor() { super(SCREEN); }

  private get loginTab() { return $('~button-login-container'); }
  private get signUpTab() { return $('~button-sign-up-container'); }
  private get email() { return $('~input-email'); }
  private get password() { return $('~input-password'); }
  private get repeatPassword() { return $('~input-repeat-password'); }

  async logIn(email: string, password: string): Promise<void> {
    await this.loginTab.click();
    await this.email.setValue(email);
    await this.password.setValue(password);
    await this.submit(LOGIN_BUTTON);
  }

  async signUp(email: string, password: string, repeat: string = password): Promise<void> {
    await this.signUpTab.click();
    await this.email.setValue(email);
    await this.password.setValue(password);
    await this.repeatPassword.setValue(repeat);
    await this.submit(SIGN_UP_BUTTON);
  }

  /** Waits for a validation message under a field. */
  async waitForError(message: string): Promise<void> {
    await $(textSelector(message)).waitForDisplayed({ timeout: Timeouts.ELEMENT });
  }

  /**
   * The keyboard can cover the submit button on small screens:
   * close it, scroll the button into view, then tap.
   */
  private async submit(buttonSelector: string): Promise<void> {
    if (await driver.isKeyboardShown()) {
      // driver.hideKeyboard() is unreliable on iOS for React Native inputs with no Done key,
      // so tap an empty part of the screen instead. Works on both platforms.
      await $(SCREEN).click();
    }
    await swipeUntilDisplayed(buttonSelector);
    await $(buttonSelector).click();
  }
}

export default new LoginScreen();
