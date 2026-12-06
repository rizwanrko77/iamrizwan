'use client';

import { useEffect, useRef, useState } from 'react';
import { getEmail, getEmailLinks } from '@/lib/site';
import { useIsBrowser } from '@/lib/useEmail';
import { track } from '@/lib/analytics';
import { CopyIcon, MailIcon } from './Icons';

/*
 * Ways to send an email, as a 2×2 grid of tiles: to me by default, or to
 * anyone passed in `to` (e.g. a client's founder), with their own subject and body. A plain mailto: link does
 * nothing on computers with no default mail app, so Gmail and Outlook web
 * links and a copy button are offered alongside it.
 */

/** `id` names the recipient in analytics (a client's slug). */
type Recipient = { id: string; getAddress: () => string; subject: string; body: string };

export default function EmailOptions({ onDone, to }: { onDone: () => void; to?: Recipient }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  // Built in the browser only, so the address isn't in the page HTML
  const isBrowser = useIsBrowser();
  const getAddress = to?.getAddress ?? getEmail;
  // Records which way people email, then runs onDone (closes the pop-up)
  const picked = (app: string) => () => {
    track('email_choice', { to: to?.id ?? 'rizwan', app });
    if (app !== 'copy') onDone();
  };
  const links = isBrowser ? (to ? getEmailLinks(to.getAddress(), to.subject, to.body) : getEmailLinks()) : null;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    picked('copy')();
    try {
      await navigator.clipboard.writeText(getAddress());
    } catch {
      // Older browsers / insecure contexts: fall back to a hidden text field
      const field = document.createElement('textarea');
      field.value = getAddress();
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="email-grid">
      <a className="email-tile" href={links?.gmail} target="_blank" rel="noopener noreferrer" onClick={picked('gmail')}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logos/gmail.svg" alt="" width={32} height={24} className="email-tile__logo" />
        <span className="email-tile__label">Gmail</span>
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <a className="email-tile" href={links?.outlook} target="_blank" rel="noopener noreferrer" onClick={picked('outlook')}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logos/outlook.svg" alt="" width={30} height={28} className="email-tile__logo" />
        <span className="email-tile__label">Outlook</span>
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <a className="email-tile" href={links?.mailApp} onClick={picked('mail_app')}>
        <span className="email-tile__icon">
          <MailIcon size={26} />
        </span>
        <span className="email-tile__label">Mail app</span>
      </a>
      <button type="button" className="email-tile" onClick={copy} data-copied={copied || undefined}>
        <span className="email-tile__icon">
          {copied ? <span aria-hidden="true" className="email-tile__check">✓</span> : <CopyIcon size={24} />}
        </span>
        <span className="email-tile__label">{copied ? 'Copied' : 'Copy address'}</span>
      </button>
      <span className="visually-hidden" role="status">
        {copied ? 'Email address copied' : ''}
      </span>
    </div>
  );
}
