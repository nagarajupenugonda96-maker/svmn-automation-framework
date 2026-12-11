import FormsScreen from '../../../src/screens/forms.screen';
import HomeScreen from '../../../src/screens/home.screen';
import LoginScreen from '../../../src/screens/login.screen';
import SwipeScreen from '../../../src/screens/swipe.screen';
import TabBar from '../../../src/screens/tab-bar';

describe('App launch and navigation', () => {
  before(async () => {
    await TabBar.waitForShown();
  });

  it('opens on the home screen', async () => {
    await HomeScreen.waitForShown();
  });

  it('opens every main screen from the tab bar', async () => {
    await TabBar.openLogin();
    await LoginScreen.waitForShown();

    await TabBar.openForms();
    await FormsScreen.waitForShown();

    await TabBar.openSwipe();
    await SwipeScreen.waitForShown();

    await TabBar.openHome();
    await HomeScreen.waitForShown();
  });
});
