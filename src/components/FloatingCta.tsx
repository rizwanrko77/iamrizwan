'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { StartConversationButton } from './ConversationModal';

const PHONE = '(max-width: 860px)';

/*
 * "Start conversation" that stays on screen on every page: top right on
 * desktop, bottom right on phones. It steps aside while the page's own
 * button is on screen, so the same button never shows twice at once.
 * On phones it also slips away while you scroll down (reading) and comes
 * back as soon as you scroll up, so it never covers the text you're on.
 */
export default function FloatingCta() {
  const pathname = usePathname();
  const [inlineVisible, setInlineVisible] = useState(false);
  const [scrolledAway, setScrolledAway] = useState(false);

  // Hide while the page's own "Start conversation" button is visible
  useEffect(() => {
    const content = document.getElementById('content');
    if (!content) return;

    const onScreen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      setInlineVisible(onScreen.size > 0);
    });

    // Watch the page's own buttons; re-check when the page content changes
    const watch = () => {
      io.disconnect();
      onScreen.clear();
      setInlineVisible(false);
      content.querySelectorAll('.actions .button').forEach((b) => io.observe(b));
    };
    const first = requestAnimationFrame(watch);
    const mo = new MutationObserver(() => requestAnimationFrame(watch));
    mo.observe(content, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(first);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  // Phones: hide while scrolling down, show again on the way up
  useEffect(() => {
    const phone = window.matchMedia(PHONE);
    let last = window.scrollY;
    let frame = 0;

    const check = () => {
      frame = 0;
      const y = window.scrollY;
      if (!phone.matches || y < 120) setScrolledAway(false);
      else if (y > last + 6) setScrolledAway(true);
      else if (y < last - 6) setScrolledAway(false);
      // Small moves (under 6px) are ignored, so a resting thumb doesn't flicker it
      if (Math.abs(y - last) > 6 || y < 120) last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    // A new page starts with the button showing
    const reset = requestAnimationFrame(() => {
      last = window.scrollY;
      setScrolledAway(false);
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(reset);
    };
  }, [pathname]);

  const hidden = inlineVisible || scrolledAway;

  return (
    <div className="floating-cta" data-hidden={hidden} inert={hidden}>
      <StartConversationButton />
      {pathname === '/' && <HomeArrow />}
    </div>
  );
}

/*
 * Home only: a loopy hand-drawn arrow that draws itself in after the
 * headline and points at the button. Drawn for desktop (button above it,
 * top right); CSS flips it upside down on phones, where the button sits
 * below it at the bottom right.
 */
function HomeArrow() {
  return (
    <svg className="floating-cta__arrow" viewBox="0 0 120 90" aria-hidden="true">
      <path
        className="floating-cta__arrow-line"
        pathLength={1}
        d="M8 84C30 84 50 76 56 60C61 46 49 39 43 47C37 56 51 63 66 53C82 42 95 29 105 13"
      />
      <path className="floating-cta__arrow-head" pathLength={1} d="M93 15L105 13L104 25" />
    </svg>
  );
}
