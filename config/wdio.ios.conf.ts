import path from 'node:path';

import { sharedConfig } from './wdio.shared.conf';

/** A simulator build (.app). A real iPhone needs a signed .ipa and WebDriverAgent signing. */
const APP_PATH: string = process.env.IOS_APP ?? path.resolve('apps/wdio-demo.app');
const DEVICE_NAME: string = process.env.IOS_DEVICE ?? 'iPhone 16';

export const config: WebdriverIO.Config = {
  ...sharedConfig,
  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': DEVICE_NAME,
      ...(process.env.IOS_VERSION ? { 'appium:platformVersion': process.env.IOS_VERSION } : {}),
      'appium:app': APP_PATH,
      'appium:newCommandTimeout': 240,
      // The first WebDriverAgent build on a fresh simulator is slow, especially on CI runners.
      'appium:wdaLaunchTimeout': 180_000,
      'appium:noReset': false,
    },
  ],
};
