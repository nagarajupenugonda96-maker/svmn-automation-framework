import { Strings } from '../../../src/data/strings';
import { newUser } from '../../../src/data/users';
import LoginScreen from '../../../src/screens/login.screen';
import NativeAlert from '../../../src/screens/native-alert';
import TabBar from '../../../src/screens/tab-bar';

describe('Sign up', () => {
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

  it('signs up a new user', async function () {
    if (driver.isIOS) {
      // KNOWN ISSUE (quarantined on iOS): after typing into "Confirm password", the iOS simulator
      // leaves the password field with 1 character and the confirm field empty, so the form fails
      // validation. Suspected cause: iOS password AutoFill on a form with two secure fields.
      // Tracked in README "Known issues". Passes on Android.
      this.skip();
    }
    const user = newUser();

    await LoginScreen.signUp(user.email, user.password);

    const alertText: string = await NativeAlert.text();
    expect(alertText).toContain(Strings.SIGN_UP_SUCCESS_TITLE);
    expect(alertText).toContain(Strings.SIGN_UP_SUCCESS_MESSAGE);
  });
});
