'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

/*
 * "On this page" rail: one short dash per section, fixed beside the sidebar.
 * The section being read gets a longer, accent-coloured dash; hovering a dash
 * shows that section's heading; clicking scrolls to it.
 *
 * On phones the rail is replaced by a segmented progress line along the
 * bottom edge of the pinned header (rendered inside the sidebar for that).
 *
 * Built from the page's own headings (the h1 plus every .section__title), so
 * any new page with sections gets it automatically. Hidden on short pages
 * (see .toc and .toc-progress in globals.css).
 */

type Item = { id: string; label: string };

const MIN_ITEMS = 3;
const INTRO_LABEL = 'Introduction';

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function collectHeadings(): { items: Item[]; els: HTMLElement[] } {
  const root = document.getElementById('content');
  if (!root) return { items: [], els: [] };
  const els = Array.from(root.querySelectorAll<HTMLElement>('h1, h2.section__title'));
  const used = new Set<string>();
  const items = els.map((el, i) => {
    const isIntro = i === 0 && el.tagName === 'H1';
    const label = isIntro ? INTRO_LABEL : (el.textContent ?? '').trim();
    if (!el.id) {
      let id = slugify(label) || `section-${i + 1}`;
      while (used.has(id) || document.getElementById(id)) id += '-x';
      el.id = id;
    }
    used.add(el.id);
    return { id: el.id, label };
  });
  return { items, els };
}

export default function PageContents() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const refresh = useRef<() => void>(() => {});
  const drag = useRef<{ startX: number; moved: boolean } | null>(null);
  const [scrub, setScrub] = useState<{ label: string; x: number } | null>(null);

  useEffect(() => {
    let els: HTMLElement[] = [];
    let frame = 0;

    /*
     * Runs every animation frame while scrolling. Each dash gets a value
     * --p from 0 to 1 for how much its section is "the one being read", and
     * the CSS sizes and colours the dash from it. Near a boundary between two
     * sections, one fades out as the other fades in, in step with the scroll.
     */
    const update = () => {
      frame = 0;
      if (!els.length) return;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - vh;

      // Reading point: 35% down the screen, sliding to the very bottom over the
      // last screenful so the final section can become current
      const nearEnd = Math.min(1, Math.max(0, (y - (maxScroll - vh)) / vh));
      const reading = y + vh * (0.35 + 0.65 * nearEnd);

      const starts = els.map((el) => el.getBoundingClientRect().top + y);
      starts[0] = Math.min(starts[0], 0); // the intro covers the top of the page
      const blend = Math.min(160, vh * 0.2); // distance over which two dashes cross-fade

      const links = navRef.current?.querySelectorAll<HTMLElement>('a') ?? [];
      const segments = barRef.current?.children ?? [];
      const docHeight = document.documentElement.scrollHeight;
      // Progress line uses the same reading point, but eased in over the first
      // stretch of scrolling so the line starts empty at the top of the page
      const lead = vh * 0.35;
      const readingForFill = reading - lead * Math.max(0, 1 - y / lead);
      let current = 0;
      let best = -1;
      starts.forEach((start, i) => {
        const next = starts[i + 1]; // undefined for the last section
        const inside = Math.min(reading - start, (next ?? Infinity) - reading);
        const p = Math.min(1, Math.max(0, inside / blend + 0.5));
        links[i]?.style.setProperty('--p', p.toFixed(3));
        // Phone bar: how much of this section has been read (0–1)
        const f = Math.min(1, Math.max(0, (readingForFill - start) / Math.max(1, (next ?? docHeight) - start)));
        (segments[i] as HTMLElement | undefined)?.style.setProperty('--f', f.toFixed(3));
        if (p > best) {
          best = p;
          current = i;
        }
      });
      setActive(current);
    };
    refresh.current = update;

    // Hover labels hide while the page scrolls (e.g. right after clicking a
    // dash, when the pointer is still resting on the rail), and only return
    // once scrolling has stopped and the pointer moves over a dash again
    let scrollTimer = 0;
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      const nav = navRef.current;
      if (!nav) return;
      nav.dataset.scrolling = 'true';
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        delete nav.dataset.scrolling;
        nav.dataset.rested = 'true';
      }, 250);
    };
    // A fresh pointer movement brings the labels back
    const onPointerMove = () => {
      if (navRef.current) delete navRef.current.dataset.rested;
    };

    const scan = () => {
      const found = collectHeadings();
      els = found.items.length >= MIN_ITEMS ? found.els : [];
      const next = found.items.length >= MIN_ITEMS ? found.items : [];
      setItems((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
      update();
    };

    scan();
    // Pick up headings that render after navigation
    const root = document.getElementById('content');
    const observer = root ? new MutationObserver(() => requestAnimationFrame(scan)) : null;
    observer?.observe(root!, { childList: true, subtree: true });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      observer?.disconnect();
      window.clearTimeout(scrollTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // Size the dashes as soon as they appear, before any scrolling
  useEffect(() => {
    refresh.current();
  }, [items]);

  if (!items.length) return null;

  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const jumpTo = (index: number) => {
    const el = document.getElementById(items[index].id);
    if (!el) return;
    if (index === 0) {
      window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
    } else {
      el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    }
    history.replaceState(null, '', `#${items[index].id}`);
  };

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    e.preventDefault();
    jumpTo(index);
  };

  /*
   * Phone progress line: tap a segment to jump to that section, or press and
   * slide along the line to move through the page (the segments are equal
   * width, so a finger position maps to a section and a point within it).
   */
  const pointAt = (clientX: number) => {
    const rect = barRef.current!.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const index = Math.min(items.length - 1, Math.floor(frac * items.length));
    return { index, within: frac * items.length - index, x: clientX - rect.left, width: rect.width };
  };

  const scrubTo = (clientX: number) => {
    const { index, within, x, width } = pointAt(clientX);
    const y = window.scrollY;
    const vh = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const starts = items.map((item) => (document.getElementById(item.id)?.getBoundingClientRect().top ?? 0) + y);
    starts[0] = 0;
    const end = starts[index + 1] ?? docHeight;
    // Put that point of the section at the reading line (35% down the screen).
    // Never all the way to the top while dragging: that would expand the
    // header and move the line out from under the finger.
    const target = starts[index] + within * (end - starts[index]) - vh * 0.35;
    window.scrollTo({ top: Math.min(docHeight - vh, Math.max(50, target)), behavior: 'auto' });
    // Keep the label fully on screen
    setScrub({ label: items[index].label, x: Math.min(width - 80, Math.max(80, x)) });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startX: e.clientX, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.abs(e.clientX - d.startX) < 6) return; // still a tap
    d.moved = true;
    scrubTo(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    setScrub(null);
    if (d && !d.moved) jumpTo(pointAt(e.clientX).index);
  };

  const onPointerCancel = () => {
    drag.current = null;
    setScrub(null);
  };

  return (
    <>
      {/* Desktop: rail of dashes beside the sidebar */}
      <nav className="toc" aria-label="On this page" ref={navRef}>
        <ol>
          {items.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={i === active ? 'location' : undefined}
                onClick={(e) => goTo(e, i)}
              >
                <span className="toc__dash" aria-hidden="true" />
                <span className="toc__label">{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Phones: segmented progress line along the header's bottom edge, one
          segment per section, filling red as it is read; the current
          section's segment is thicker. The touch area is taller than the line
          and reaches up into the header, never down over the page. */}
      <div
        className="toc-progress"
        aria-hidden="true"
        data-scrubbing={scrub !== null}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        {scrub && (
          <span className="toc-progress__label" style={{ left: scrub.x }}>
            {scrub.label}
          </span>
        )}
        <div className="toc-progress__track" ref={barRef}>
          {items.map((item, i) => (
            <span key={item.id} className="toc-progress__segment" data-current={i === active} />
          ))}
        </div>
      </div>
    </>
  );
}
