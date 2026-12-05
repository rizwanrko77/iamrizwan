'use client';

import { FormEvent, useState } from 'react';
import { getEmail } from '@/lib/site';
import { openBooking, type BookingPrefill } from '@/lib/cal';

/*
 * Contact form shown inside the "Start a conversation" pop-up.
 * Sends the answers to the Google Apps Script web app in
 * NEXT_PUBLIC_CONTACT_FORM_URL, which saves them to the "Leads" sheet and
 * emails a confirmation (CC: Rizwan and any teammates added).
 */

type Status = 'idle' | 'sending' | 'success' | 'error';

const EMPTY = {
  name: '',
  email: '',
  website: '',
  about: '',
  customers: '',
  salesTeam: '',
  notes: '',
  team: '',
  companyFax: '', // honeypot: real people never see or fill this
};

type Fields = typeof EMPTY;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Split "a@x.com, b@y.com" (commas, spaces or new lines) into a clean list */
export function parseEmails(value: string) {
  return value
    .split(/[\s,;]+/)
    .map((e) => e.trim())
    .filter(Boolean);
}

function validate(f: Fields): string | null {
  if (!f.name.trim() || !f.email.trim() || !f.website.trim() || !f.about.trim() || !f.customers.trim() || !f.salesTeam.trim()) {
    return 'Please fill in all the required fields.';
  }
  if (!EMAIL_RE.test(f.email.trim())) return 'Please enter a valid email address.';
  if (!/\.[a-z]{2,}/i.test(f.website.trim())) return 'Please enter a valid website, e.g. yourproduct.com.';
  const team = parseEmails(f.team);
  if (team.some((e) => !EMAIL_RE.test(e))) return 'One of the teammate emails doesn’t look right.';
  if (team.length > 5) return 'You can add up to 5 teammates.';
  return null;
}

/** Form answers in the shape the Cal.com booking pop-up prefills from */
function toPrefill(f: Fields): BookingPrefill {
  return {
    name: f.name,
    email: f.email,
    website: f.website,
    about: f.about,
    customers: f.customers,
    salesTeam: f.salesTeam,
    notes: f.notes,
    team: parseEmails(f.team).filter((e) => EMAIL_RE.test(e)),
  };
}

export default function ContactForm({ onDone, onSent }: { onDone: () => void; onSent?: () => void }) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  // What was sent, so "Book a discovery call" can prefill Cal.com's questions
  const [submitted, setSubmitted] = useState<BookingPrefill | null>(null);

  const bookCall = (prefill: BookingPrefill) => {
    onDone();
    openBooking(prefill);
  };

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const problem = validate(fields);
    if (problem) {
      setError(problem);
      setStatus('error');
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_URL;
    if (!endpoint) {
      setError('The form isn’t set up yet. Please email me at ' + getEmail() + '.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setError('');

    try {
      // Apps Script doesn't send CORS headers, so the response can't be read.
      // text/plain avoids a CORS preflight; the script parses the JSON body itself.
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          type: 'Lead',
          name: fields.name.trim(),
          email: fields.email.trim(),
          website: fields.website.trim(),
          about: fields.about.trim(),
          customers: fields.customers.trim(),
          salesTeam: fields.salesTeam.trim(),
          notes: fields.notes.trim(),
          team: parseEmails(fields.team),
          companyFax: fields.companyFax,
        }),
      });
      setSubmitted(toPrefill(fields));
      onSent?.();
      setStatus('success');
      setFields(EMPTY);
    } catch {
      setError('Something went wrong. Please try again, or email me at ' + getEmail() + '.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="form-success" role="status">
        <h2 id="modal-title" className="modal__title">Thanks, it&apos;s with me.</h2>
        <p>
          I read every message myself and will reply by email. A copy of what you sent is on its way to your inbox.
          If you don&apos;t see it, please check your spam folder and mark it as &ldquo;Not spam&rdquo; so my reply
          reaches you.
        </p>
        <p>
          Want to skip ahead?{' '}
          <button type="button" className="inline-button" onClick={() => bookCall(submitted ?? {})}>
            Book a discovery call →
          </button>{' '}
          Your answers are already filled in.
        </p>
        <div className="actions" style={{ marginTop: '1.5rem' }}>
          <button type="button" className="button" onClick={() => { setStatus('idle'); onDone(); }}>
            Close
          </button>
        </div>
      </div>
    );
  }

  const disabled = status === 'sending';

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form__row">
        <Field label="Your name" name="name" required autoComplete="name" value={fields.name} onChange={update} disabled={disabled} />
        <Field label="Email address" name="email" type="email" required autoComplete="email" value={fields.email} onChange={update} disabled={disabled} />
      </div>

      <Field
        label="Product / business website"
        name="website"
        required
        autoComplete="url"
        placeholder="yourproduct.com"
        value={fields.website}
        onChange={update}
        disabled={disabled}
      />

      <Field
        label="About your product / business"
        name="about"
        required
        multiline
        placeholder="What it does, who it's for, and where it is today."
        maxLength={1000}
        value={fields.about}
        onChange={update}
        disabled={disabled}
      />

      <div className="form__row">
        <Field
          label="Do you have real customers?"
          name="customers"
          required
          placeholder="e.g. Yes, 40 paying / Not yet"
          value={fields.customers}
          onChange={update}
          disabled={disabled}
        />
        <Field
          label="Do you have an existing sales team?"
          name="salesTeam"
          required
          placeholder="e.g. No, founders sell"
          value={fields.salesTeam}
          onChange={update}
          disabled={disabled}
        />
      </div>

      <Field
        label="Additional notes"
        name="notes"
        multiline
        rows={3}
        value={fields.notes}
        onChange={update}
        disabled={disabled}
      />

      <Field
        label="Add your team"
        name="team"
        hint="Teammates' emails, separated by commas. They'll get a copy too."
        placeholder="cofounder@yourproduct.com"
        value={fields.team}
        onChange={update}
        disabled={disabled}
      />

      {/* Honeypot: hidden from people and screen readers, bots tend to fill it */}
      <div className="form__trap" aria-hidden="true">
        <label>
          Company fax
          <input type="text" name="companyFax" tabIndex={-1} autoComplete="off" value={fields.companyFax} onChange={update} />
        </label>
      </div>

      {status === 'error' && error && (
        <p className="form__error" role="alert">
          {error}
        </p>
      )}

      <div className="form__footer">
        <button type="submit" className="button" disabled={disabled}>
          {disabled ? 'Sending…' : 'Send'}
        </button>
        <p className="form__alt">
          Prefer to talk?{' '}
          {/* Carries over whatever has been typed so far */}
          <button type="button" className="inline-button" onClick={() => bookCall(toPrefill(fields))}>
            Book a call
          </button>
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  required = false,
  multiline = false,
  rows = 4,
  hint,
  ...input
}: {
  label: string;
  name: keyof Fields;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  hint?: string;
  type?: string;
  maxLength?: number;
  autoComplete?: string;
  placeholder?: string;
  value: string;
  disabled?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  const id = `contact-${name}`;
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="form__field">
      <label htmlFor={id} className="form__label">
        {label}
        {!required && <span className="form__optional"> (optional)</span>}
      </label>
      {multiline ? (
        <textarea id={id} name={name} rows={rows} required={required} aria-describedby={hintId} className="form__input" {...input} />
      ) : (
        <input id={id} name={name} type={input.type ?? 'text'} required={required} aria-describedby={hintId} className="form__input" {...input} />
      )}
      {hint && (
        <span id={hintId} className="form__hint">
          {hint}
        </span>
      )}
    </div>
  );
}
