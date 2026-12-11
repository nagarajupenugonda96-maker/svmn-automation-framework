import { Timeouts } from '../helpers/timeouts';

/** The bottom tab bar shared by every screen of the demo app. */
class TabBar {
  private get home() { return $('~Home'); }
  private get login() { return $('~Login'); }
  private get forms() { return $('~Forms'); }
  private get swipe() { return $('~Swipe'); }

  /** Waits for the app to finish its cold start. */
  async waitForShown(): Promise<void> {
    await this.home.waitForDisplayed({ timeout: Timeouts.APP_LAUNCH });
  }

  async openHome(): Promise<void> { await this.home.click(); }
  async openLogin(): Promise<void> { await this.login.click(); }
  async openForms(): Promise<void> { await this.forms.click(); }
  async openSwipe(): Promise<void> { await this.swipe.click(); }
}

export default new TabBar();
