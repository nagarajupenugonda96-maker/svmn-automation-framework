import path from 'node:path';

import { sharedConfig } from './wdio.shared.conf';

/** Override with env vars locally or in CI; defaults suit a single local emulator. */
const APP_PATH: string = process.env.ANDROID_APP ?? path.resolve('apps/wdio-demo.apk');
const DEVICE_NAME: string = process.env.ANDROID_DEVICE ?? 'Android Emulator';

export const config: WebdriverIO.Config = {
  ...sharedConfig,
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': DEVICE_NAME,
      ...(process.env.ANDROID_VERSION ? { 'appium:platformVersion': process.env.ANDROID_VERSION } : {}),
      'appium:app': APP_PATH,
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
      // Fresh app data per session, so no test depends on what an earlier spec left behind.
      'appium:noReset': false,
    },
  ],
};
