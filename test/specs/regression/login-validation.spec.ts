import { Strings } from '../../../src/data/strings';
import { newUser, SHORT_PASSWORD_LENGTH } from '../../../src/data/users';
import LoginScreen from '../../../src/screens/login.screen';
import NativeAlert from '../../../src/screens/native-alert';
import TabBar from '../../../src/screens/tab-bar';

describe('Login validation', () => {
  beforeEach(async () => {
    await TabBar.waitForShown();
    await TabBar.openLogin();
    await LoginScreen.waitForShown();
  });

  it('rejects an invalid email address', async () => {
    const user = newUser();

    await LoginScreen.logIn('not-an-email', user.password);

    await LoginScreen.waitForError(Strings.INVALID_EMAIL_ERROR);
    expect(await NativeAlert.isShown()).toBe(false);
  });

  it('rejects a password shorter than 8 characters', async () => {
    const user = newUser();

    await LoginScreen.logIn(user.email, 'x'.repeat(SHORT_PASSWORD_LENGTH));

    await LoginScreen.waitForError(Strings.SHORT_PASSWORD_ERROR);
    expect(await NativeAlert.isShown()).toBe(false);
  });
});
