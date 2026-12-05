'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navLinks, site } from '@/lib/site';
import { initCal, openBooking } from '@/lib/cal';
import { CalendarIcon, FormIcon, LinkedInIcon, MailIcon, MenuIcon } from './Icons';
import { useOpenConversation } from './ConversationModal';

/*
 * Desktop: fixed left column (photo, name, icons, links).
 * Phone: the same block sits at the top of the page. Once it scrolls out of
 * view, a compact sticky bar slides in with the photo as a logo and a menu.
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

function NavList({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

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
              onNavigate?.();
            }}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Sidebar() {
  const asideRef = useRef<HTMLElement>(null);
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Show the compact bar once the full header has scrolled away (phones only via CSS)
  useEffect(() => {
    const el = asideRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setCompact(!entry.isIntersecting);
        // Full header is back in view, so the compact menu is no longer needed
        if (entry.isIntersecting) setMenuOpen(false);
      },
      { rootMargin: '-56px 0px 0px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Load Cal.com in the background once the page has settled, so the booking pop-up opens instantly
  useEffect(() => {
    const timer = window.setTimeout(initCal, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <aside className="sidebar" ref={asideRef}>
        <div className="sidebar__inner">
          {/* Photo on the left; name with the icons directly under it on the right */}
          <div className="sidebar__identity">
            <Link href="/" tabIndex={-1} aria-hidden="true">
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
      </aside>

      <div className="topbar" data-visible={compact} aria-hidden={!compact} inert={!compact}>
        <div className="topbar__bar">
          <Link href="/" className="topbar__identity" onClick={() => window.scrollTo({ top: 0 })}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/rizwan-avatar.jpg" alt="" className="topbar__photo" width={32} height={32} />
            <span>{site.shortName}</span>
          </Link>
          <button
            type="button"
            className="topbar__toggle"
            aria-expanded={menuOpen}
            aria-controls="topbar-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
        <div id="topbar-menu" className="topbar__menu" hidden={!menuOpen}>
          <nav aria-label="Main">
            <NavList className="nav-list nav-list--menu" onNavigate={() => setMenuOpen(false)} />
          </nav>
          <SocialIcons />
        </div>
      </div>
    </>
  );
}
