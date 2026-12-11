import { dismissKeyboard } from '../helpers/keyboard';
import { BaseScreen } from './base.screen';

class FormsScreen extends BaseScreen {
  constructor() { super('~Forms-screen'); }

  private get textInput() { return $('~text-input'); }
  private get textResult() { return $('~input-text-result'); }
  private get toggle() { return $('~switch'); }
  private get toggleHint() { return $('~switch-text'); }

  /** Types into the input and closes the keyboard, which would otherwise cover the tab bar. */
  async typeText(text: string): Promise<void> {
    await this.textInput.setValue(text);
    await dismissKeyboard();
  }

  async typedResult(): Promise<string> {
    return this.textResult.getText();
  }

  async tapSwitch(): Promise<void> {
    await this.toggle.click();
  }

  async switchHint(): Promise<string> {
    return this.toggleHint.getText();
  }
}

export default new FormsScreen();
