'use client';

import { useSyncExternalStore } from 'react';
import { getEmail } from './site';

/*
 * The email address only exists after the page loads in a real browser.
 * During the static build (and for bots reading the HTML) these return null.
 */

const subscribe = () => () => {};

export function useIsBrowser() {
  return useSyncExternalStore(
    subscribe,
    () => true, // in the browser
    () => false, // in the static HTML
  );
}

export function useEmail() {
  return useIsBrowser() ? getEmail() : null;
}

