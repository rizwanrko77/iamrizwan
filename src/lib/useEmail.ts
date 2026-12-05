'use client';

import { useSyncExternalStore } from 'react';
import { getEmail, getEmailLinks } from './site';

/*
 * The email address only exists after the page loads in a real browser.
 * During the static build (and for bots reading the HTML) these return null.
 */

const subscribe = () => () => {};

function useIsBrowser() {
  return useSyncExternalStore(
    subscribe,
    () => true, // in the browser
    () => false, // in the static HTML
  );
}

export function useEmail() {
  return useIsBrowser() ? getEmail() : null;
}

export function useEmailLinks() {
  return useIsBrowser() ? getEmailLinks() : null;
}
