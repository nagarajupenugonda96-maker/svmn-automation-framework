import { Timeouts } from '../helpers/timeouts';

/**
 * Every screen knows one selector that proves it is open.
 * Specs call waitForShown() before acting, so failures say "Login screen never opened"
 * instead of "element not found".
 */
export abstract class BaseScreen {
  protected constructor(private readonly screenSelector: string) {}

  async waitForShown(timeout: number = Timeouts.ELEMENT): Promise<void> {
    await $(this.screenSelector).waitForDisplayed({ timeout });
  }

  async isShown(): Promise<boolean> {
    return $(this.screenSelector).isDisplayed();
  }
}
