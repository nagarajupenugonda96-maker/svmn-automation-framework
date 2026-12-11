import { Gesture } from './timeouts';

export interface Point {
  x: number;
  y: number;
}

/** A one-finger swipe between two screen points, using W3C pointer actions. */
export async function swipe(from: Point, to: Point): Promise<void> {
  await driver
    .action('pointer', { parameters: { pointerType: 'touch' } })
    .move({ x: Math.round(from.x), y: Math.round(from.y) })
    .down()
    .pause(Gesture.PRESS_PAUSE_MS)
    .move({ duration: Gesture.SWIPE_DURATION_MS, x: Math.round(to.x), y: Math.round(to.y) })
    .up()
    .perform();
}

/** A single tap at a screen point. */
export async function tapAt(point: Point): Promise<void> {
  await driver
    .action('pointer', { parameters: { pointerType: 'touch' } })
    .move({ x: Math.round(point.x), y: Math.round(point.y) })
    .down()
    .pause(Gesture.PRESS_PAUSE_MS)
    .up()
    .perform();
}

/** Swipes up in the middle of the screen, which scrolls the content down. */
export async function swipeUp(): Promise<void> {
  const { width, height } = await driver.getWindowSize();
  await swipe({ x: width / 2, y: height * 0.75 }, { x: width / 2, y: height * 0.3 });
}

/**
 * Swipes up until the element is displayed.
 *
 * @throws Error if the element is still not displayed after the maximum number of swipes.
 */
export async function swipeUntilDisplayed(
  selector: string,
  maxSwipes: number = Gesture.MAX_SWIPES_TO_FIND,
): Promise<void> {
  for (let attempt = 0; attempt <= maxSwipes; attempt++) {
    if (await $(selector).isDisplayed()) {
      return;
    }
    await swipeUp();
  }
  throw new Error(`Element ${selector} not displayed after ${maxSwipes} swipes`);
}
