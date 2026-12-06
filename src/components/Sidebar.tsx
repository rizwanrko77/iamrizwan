'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { navLinks, site } from '@/lib/site';
import { initCal, openBooking } from '@/lib/cal';
import { CalendarIcon, FormIcon, LinkedInIcon, MailIcon } from './Icons';
import { useOpenConversation } from './ConversationModal';
import PageContents from './PageContents';

/*
 * Desktop: fixed left column (photo, name, icons, links).
 * Phone: the same block, centred, pinned to the top of the screen; it
 * compacts into one row of name and icons once the page is scrolled.
 */

function SocialIcons() {
  const openConversation = useOpenConversation();
  return (
    <ul className="social" aria-label="Elsewhere">
      <li>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect on LinkedIn"
          data-tooltip="Connect on LinkedIn"
        >
          <LinkedInIcon />
        </a>
      </li>
      <li>
        {/* Opens the pop-up on the email choices (Gmail, Outlook, mail app, copy) */}
        <button
          type="button"
          onClick={() => openConversation('email')}
          aria-label="Send an email"
          data-tooltip="Send an email"
        >
          <MailIcon />
        </button>
      </li>
      <li>
        {/* Opens the Cal.com booking pop-up on the page */}
        <button
          type="button"
          onClick={() => openBooking()}
          aria-label="Schedule a meeting"
          data-tooltip="Schedule a meeting"
        >
          <CalendarIcon />
        </button>
      </li>
      <li>
        {/* Opens the "Start a conversation" pop-up straight on the contact form */}
        <button
          type="button"
          onClick={() => openConversation('form')}
          aria-label="Fill the contact form"
          data-tooltip="Fill the contact form"
        >
          <FormIcon />
        </button>
      </li>
    </ul>
  );
}

function NavList({ className }: { className: string }) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <ul className={className}>
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-current={isActive(link.href) ? 'page' : undefined}
            onClick={() => {
              // Always start a new page at the top
              window.scrollTo({ top: 0 });
            }}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/*
 * Phones: the header is pinned, and it morphs with the scroll. At the top of
 * the page it shows the full centred block; over the first stretch of
 * scrolling the photo fades away, the name slides left, the icons slide
 * right, the links rise and the header shrinks, all in step with the
 * finger. Stop halfway and it stays halfway; scroll back and it reverses.
 *
 * How: the header always keeps its full layout. Once (and again on resize or
 * when its content changes) we measure where each piece sits in the full
 * layout and in the compact one (CSS on [data-compact], applied only for the
 * instant of measuring). Scrolling then just moves each piece part of the way
 * between the two, and sets the header's height in between.
 */
const PHONE = '(max-width: 860px)';
const PARTS = ['.sidebar__name', '.sidebar__identity .social', '.sidebar__nav'];

type Geometry = {
  full: number; // header height at the top of the page
  compact: number; // header height once fully scrolled
  shifts: { el: HTMLElement; dx: number; dy: number }[];
  photo: HTMLElement | null;
};

export default function Sidebar() {
  const asideRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const aside = asideRef.current;
    if (!aside) return;
    let geo: Geometry | null = null;
    let frame = 0;

    const parts = () =>
      PARTS.map((sel) => aside.querySelector<HTMLElement>(sel)).filter((el): el is HTMLElement => !!el);
    const photo = () => aside.querySelector<HTMLElement>('.sidebar__photo-link');

    const clear = () => {
      aside.style.height = '';
      [...parts(), photo()].forEach((el) => {
        if (!el) return;
        el.style.transform = '';
        el.style.opacity = '';
        el.style.pointerEvents = '';
      });
    };

    const apply = () => {
      frame = 0;
      if (!geo) return;
      const range = Math.max(1, geo.full - geo.compact);
      // On a short page (the home page on a phone) the bottom can come before
      // the header has finished shrinking: morph over whatever scroll the page
      // has, so reaching the bottom always means the compact header
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const span = room > 0 ? Math.min(range, room) : range;
      const t = Math.min(1, Math.max(0, window.scrollY / span));
      aside.style.height = `${geo.full - t * range}px`;
      geo.shifts.forEach(({ el, dx, dy }) => {
        el.style.transform = t ? `translate(${(dx * t).toFixed(2)}px, ${(dy * t).toFixed(2)}px)` : '';
      });
      if (geo.photo) {
        // Fades out over the first third, shrinking a little as it goes, so
        // it's gone before the name slides across where it was
        const fade = Math.min(1, t * 3);
        geo.photo.style.opacity = String(1 - fade);
        geo.photo.style.transform = t ? `scale(${1 - 0.2 * fade})` : '';
        geo.photo.style.pointerEvents = fade > 0.5 ? 'none' : '';
      }
    };

    const measure = () => {
      clear();
      const full = aside.offsetHeight;
      document.documentElement.style.setProperty('--header-h', `${full}px`);
      if (!window.matchMedia(PHONE).matches) {
        geo = null;
        return;
      }
      const els = parts();
      const before = els.map((el) => el.getBoundingClientRect());
      aside.dataset.compact = '';
      const compact = aside.offsetHeight;
      const after = els.map((el) => el.getBoundingClientRect());
      delete aside.dataset.compact;
      geo = {
        full,
        compact,
        shifts: els.map((el, i) => ({
          el,
          dx: after[i].left - before[i].left,
          dy: after[i].top - before[i].top,
        })),
        photo: photo(),
      };
      apply();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    measure();
    document.fonts?.ready.then(measure);
    // Re-measure when the header's content changes (e.g. the progress line appears)
    const mo = new MutationObserver(() => requestAnimationFrame(measure));
    mo.observe(aside, { childList: true, subtree: true });
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      mo.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // Load Cal.com in the background once the page has settled, so the booking pop-up opens instantly
  useEffect(() => {
    const timer = window.setTimeout(initCal, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <aside className="sidebar" ref={asideRef}>
      <div className="sidebar__inner">
        {/* Photo on the left; name with the icons directly under it on the right */}
        <div className="sidebar__identity">
          <Link href="/" className="sidebar__photo-link" tabIndex={-1} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/rizwan-portrait.jpg?v=2" alt="" className="sidebar__photo" width={72} height={90} />
          </Link>
          <div className="sidebar__identity-text">
            <Link href="/" className="sidebar__name">{site.shortName}</Link>
            <SocialIcons />
          </div>
        </div>

        <nav aria-label="Main" className="sidebar__nav">
          <NavList className="nav-list" />
        </nav>
      </div>

      {/* Section guide: dashes beside the text on desktop, a progress line
          along this header's bottom edge on phones */}
      <PageContents />
    </aside>
  );
}
