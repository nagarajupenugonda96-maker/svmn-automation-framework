import { randomUUID } from 'node:crypto';

import { Strings } from '../../../src/data/strings';
import FormsScreen from '../../../src/screens/forms.screen';
import TabBar from '../../../src/screens/tab-bar';

describe('Forms', () => {
  beforeEach(async () => {
    await TabBar.waitForShown();
    await TabBar.openForms();
    await FormsScreen.waitForShown();
  });

  it('echoes typed text below the input', async () => {
    const text: string = `hello-${randomUUID().slice(0, 6)}`;

    await FormsScreen.typeText(text);

    expect(await FormsScreen.typedResult()).toBe(text);
  });

  it('toggles the switch on and off', async () => {
    expect(await FormsScreen.switchHint()).toBe(Strings.SWITCH_OFF_HINT);

    await FormsScreen.tapSwitch();
    expect(await FormsScreen.switchHint()).toBe(Strings.SWITCH_ON_HINT);

    await FormsScreen.tapSwitch();
    expect(await FormsScreen.switchHint()).toBe(Strings.SWITCH_OFF_HINT);
  });
});
