'use client';

import { useEffect, useRef, useState } from 'react';
import { getEmail } from '@/lib/site';
import { useEmailLinks } from '@/lib/useEmail';
import { CopyIcon, MailIcon } from './Icons';

/*
 * Ways to email Rizwan, as a 2×2 grid of tiles. A plain mailto: link does
 * nothing on computers with no default mail app, so Gmail and Outlook web
 * links and a copy button are offered alongside it.
 */

export default function EmailOptions({ onDone }: { onDone: () => void }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  // Built in the browser only, so the address isn't in the page HTML
  const links = useEmailLinks();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getEmail());
    } catch {
      // Older browsers / insecure contexts: fall back to a hidden text field
      const field = document.createElement('textarea');
      field.value = getEmail();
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
      <a className="email-tile" href={links?.gmail} target="_blank" rel="noopener noreferrer" onClick={onDone}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logos/gmail.svg" alt="" width={32} height={24} className="email-tile__logo" />
        <span className="email-tile__label">Gmail</span>
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <a className="email-tile" href={links?.outlook} target="_blank" rel="noopener noreferrer" onClick={onDone}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logos/outlook.svg" alt="" width={30} height={28} className="email-tile__logo" />
        <span className="email-tile__label">Outlook</span>
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <a className="email-tile" href={links?.mailApp} onClick={onDone}>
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
