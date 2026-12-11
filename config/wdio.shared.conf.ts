import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import allureReporter from '@wdio/allure-reporter';

import { Timeouts } from '../src/helpers/timeouts';

const REPORTS_DIR: string = path.resolve('reports');
const IS_CI: boolean = Boolean(process.env.CI);
const PAGE_SOURCE_LOG_LIMIT = 20_000;

function safeName(title: string): string {
  return title.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
}

/** Saves a file under reports/ and attaches it to the Allure result. */
function saveArtifact(folder: string, fileName: string, content: Buffer | string, mime: string): void {
  const dir: string = path.join(REPORTS_DIR, folder);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, fileName), content);
  allureReporter.addAttachment(fileName, content, mime);
}

/**
 * Settings shared by Android and iOS. The platform configs add only capabilities.
 * Spec paths are relative to this file.
 */
export const sharedConfig: Omit<WebdriverIO.Config, 'capabilities'> = {
  runner: 'local',
  specs: ['../test/specs/**/*.spec.ts'],
  suites: {
    smoke: ['../test/specs/smoke/**/*.spec.ts'],
    regression: ['../test/specs/regression/**/*.spec.ts'],
  },
  // One device per job. Scale out with a CI matrix, not with parallel sessions on one emulator.
  maxInstances: 1,
  logLevel: 'warn',
  waitforTimeout: Timeouts.ELEMENT,
  connectionRetryTimeout: Timeouts.SESSION,
  connectionRetryCount: 2,
  // One retry in CI absorbs emulator noise. Anything that passes only on retry is flaky: fix it.
  specFileRetries: IS_CI ? 1 : 0,

  services: [['appium', { logPath: path.join(REPORTS_DIR, 'appium') }]],

  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: Timeouts.TEST },
  reporters: [
    'spec',
    ['allure', { outputDir: path.join(REPORTS_DIR, 'allure-results'), disableWebdriverStepsReporting: true }],
  ],

  beforeTest: async function () {
    try {
      await driver.startRecordingScreen();
    } catch (error) {
      // Recording is a debugging aid, not part of the test: iOS needs ffmpeg installed.
      // Warn and carry on instead of failing a test that would otherwise pass.
      console.warn(`Screen recording not started: ${(error as Error).message}`);
    }
  },

  afterTest: async function (test, _context, { passed }) {
    const name: string = safeName(`${test.parent}-${test.title}`);
    let video: string | undefined;
    try {
      video = await driver.stopRecordingScreen();
    } catch (error) {
      console.warn(`Screen recording not stopped: ${(error as Error).message}`);
    }
    if (passed) {
      return;
    }
    // Screenshot is attached to Allure automatically by the reporter.
    await driver.takeScreenshot();
    if (video) {
      saveArtifact('videos', `${name}.mp4`, Buffer.from(video, 'base64'), 'video/mp4');
    }
    if (IS_CI) {
      // Print the element tree into the job log so failures can be diagnosed without artifacts.
      const source: string = await driver.getPageSource();
      console.log(`--- page source at failure (${name}) ---\n${source.slice(0, PAGE_SOURCE_LOG_LIMIT)}`);
    }
    const logType: string = driver.isAndroid ? 'logcat' : 'syslog';
    try {
      const entries = (await driver.getLogs(logType)) as Array<{ message?: string }>;
      const lines: string = entries.map((entry) => entry.message ?? '').join('\n');
      saveArtifact('device-logs', `${name}.${logType}.txt`, lines, 'text/plain');
    } catch (error) {
      console.warn(`Device log (${logType}) not collected: ${(error as Error).message}`);
    }
  },
};
