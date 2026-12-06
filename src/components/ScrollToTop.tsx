'use client';

import { usePathname } from 'next/navigation';
import { useLayoutEffect, useRef } from 'react';

/*
 * Every new page opens at the top. Next.js keeps the scroll position when
 * the new page is already in view, and here the content area always fills
 * the screen, so pages would otherwise open halfway down.
 * Back and Forward still return to where you were, and links to a section
 * (#faq) still jump to it.
 */
export default function ScrollToTop() {
  const pathname = usePathname();
  const first = useRef(true);
  const viaHistory = useRef(false);

  useLayoutEffect(() => {
    const onPop = () => {
      viaHistory.current = true;
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (viaHistory.current) {
      viaHistory.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
