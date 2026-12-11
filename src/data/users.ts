import { randomUUID } from 'node:crypto';

export interface TestUser {
  email: string;
  password: string;
}

/**
 * A fresh user for each test, so tests never share data or depend on order.
 * No credentials are stored in the repo.
 */
export function newUser(): TestUser {
  const id: string = randomUUID().slice(0, 8);
  return { email: `qa+${id}@example.com`, password: `Pw-${id}-${id}` };
}

/** A password one character shorter than the app's 8-character minimum. */
export const SHORT_PASSWORD_LENGTH = 7;
