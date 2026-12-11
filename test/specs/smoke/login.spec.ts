import { Strings } from '../../../src/data/strings';
import { newUser } from '../../../src/data/users';
import LoginScreen from '../../../src/screens/login.screen';
import NativeAlert from '../../../src/screens/native-alert';
import TabBar from '../../../src/screens/tab-bar';

describe('Login', () => {
  beforeEach(async () => {
    await TabBar.waitForShown();
    await TabBar.openLogin();
    await LoginScreen.waitForShown();
  });

  afterEach(async () => {
    if (await NativeAlert.isShown()) {
      await NativeAlert.accept();
    }
  });

  it('logs in with a valid email and password', async () => {
    const user = newUser();

    await LoginScreen.logIn(user.email, user.password);

    const alertText: string = await NativeAlert.text();
    expect(alertText).toContain(Strings.LOGIN_SUCCESS_TITLE);
    expect(alertText).toContain(Strings.LOGIN_SUCCESS_MESSAGE);
  });
});
