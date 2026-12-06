'use client';

import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { clientEmail, clients, contactShortName, displayUrl, getClientEmail, type Client, type ClientStatus } from '@/lib/clients';
import { spots } from '@/lib/site';
import { useIsBrowser } from '@/lib/useEmail';
import { track } from '@/lib/analytics';
import EmailOptions from './EmailOptions';
import { CloseIcon, LinkedInIcon, MailIcon } from './Icons';

/*
 * "Clients" pop-up. Any SeeClientsButton opens it.
 * The list shows how many startups I'm working with, a filter
 * (all / active / past) and one card per client; a card opens that
 * client's details, with a way back. Emailing a client's contact opens the
 * same email choices as emailing me, prefilled. Same native <dialog> as the
 * conversation pop-up: Escape closes it and focus stays inside.
 */

type Filter = 'all' | ClientStatus;

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'past', label: 'Past' },
];

const STATUS_LABEL: Record<ClientStatus, string> = { active: 'Active', past: 'Past' };

/** Opens the pop-up: on the list, or straight on one client (by slug). */
const ClientsContext = createContext<(slug?: string, email?: boolean) => void>(() => {});

export function ClientsProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<Client | null>(null);

  // Bumped on every opening, so a client's details start fresh each time
  const [openId, setOpenId] = useState(0);
  const [startEmail, setStartEmail] = useState(false);

  const open = useCallback((slug?: string, email = false) => {
    track('clients_open', { client: slug });
    if (slug) track('client_view', { client: slug });
    setSelected(clients.find((c) => c.slug === slug) ?? null);
    setStartEmail(email);
    setOpenId((n) => n + 1);
    setFilter('all');
    dialogRef.current?.showModal();
  }, []);
  const close = useCallback(() => dialogRef.current?.close(), []);

  const active = clients.filter((c) => c.status === 'active').length;
  const shown = filter === 'all' ? clients : clients.filter((c) => c.status === filter);
  const count = (f: Filter) => (f === 'all' ? clients.length : clients.filter((c) => c.status === f).length);

  return (
    <ClientsContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className="modal"
        aria-labelledby="clients-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="modal__panel">
          <button type="button" className="modal__close" onClick={close} aria-label="Close">
            <CloseIcon />
          </button>

          {selected ? (
            <ClientDetails
              key={`${selected.slug}-${openId}`}
              client={selected}
              startEmailing={startEmail}
              onBack={() => setSelected(null)}
              onDone={close}
            />
          ) : (
            <>
              <p className="label">Clients</p>
              <h2 id="clients-title" className="modal__title">
                {active === 1 ? 'Working with 1 startup right now.' : `Working with ${active} startups right now.`}
              </h2>
              <p className="modal__text">
                {`I take on at most ${spots.total} startups at a time, and ${active} of those spots are taken. Pick a client to see what I’m doing for them, or ask their founder how it’s going.`}
              </p>

              <div className="clients__filters" role="group" aria-label="Show clients">
                {FILTERS.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    className="clients__filter"
                    aria-pressed={filter === f.key}
                    onClick={() => setFilter(f.key)}
                  >
                    {f.label} <span className="clients__filter-count">{count(f.key)}</span>
                  </button>
                ))}
              </div>

              {shown.length > 0 ? (
                <ul className="clients__list">
                  {shown.map((c) => (
                    <li key={c.slug}>
                      <button type="button" className="client-card" onClick={() => {
                          track('client_view', { client: c.slug });
                          setSelected(c);
                        }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="client-card__logo" src={c.logo} alt="" width={44} height={44} />
                        <span>
                          <strong className="client-card__name">
                            {c.name}
                            <ContactHints client={c} />
                          </strong>
                          <span className="client-card__tagline">{c.tagline}</span>
                        </span>
                        <span className="client-status" data-status={c.status}>{STATUS_LABEL[c.status]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="clients__empty">
                  {filter === 'past'
                    ? 'No past clients yet. My first startups are still in their 90 days.'
                    : 'No clients here yet.'}
                </p>
              )}
            </>
          )}
        </div>
      </dialog>
    </ClientsContext.Provider>
  );
}

function ClientDetails({
  client,
  startEmailing = false,
  onBack,
  onDone,
}: {
  client: Client;
  /** Open straight on the email screen (from a quote's email icon). */
  startEmailing?: boolean;
  onBack: () => void;
  onDone: () => void;
}) {
  // Joined in the browser only, so the address isn't in the page HTML
  const email = useIsBrowser() ? getClientEmail(client) : null;
  const [emailing, setEmailing] = useState(startEmailing);
  const { contact } = client;
  const short = contact && contactShortName(contact);

  if (emailing && contact) {
    return (
      <>
        <button type="button" className="modal__back" onClick={() => setEmailing(false)}>
          ← {client.name}
        </button>
        <h2 id="clients-title" className="modal__title">{`Email ${short}.`}</h2>
        <p className="modal__text">
          Write to <strong>{email ?? short}</strong> from wherever you usually send email. The subject and a first
          line are filled in for you.
        </p>
        <EmailOptions to={clientEmail({ ...client, contact })} onDone={onDone} />
      </>
    );
  }

  return (
    <>
      <button type="button" className="modal__back" onClick={onBack}>
        ← All clients
      </button>
      <ClientProfile client={client} titleId="clients-title" titleClass="modal__title" onEmail={() => setEmailing(true)} />
    </>
  );
}

/*
 * Everything about one client: logo, name, status, website, what they do,
 * what I'm doing, their quote and how to reach them. Shared by the pop-up
 * its quote; `onEmail` decides where "email" leads.
 */
export function ClientProfile({
  client,
  titleId,
  titleClass,
  onEmail,
}: {
  client: Client;
  titleId: string;
  titleClass: string;
  onEmail: () => void;
}) {
  // Joined in the browser only, so the address isn't in the page HTML
  const email = useIsBrowser() ? getClientEmail(client) : null;
  const { contact } = client;
  const short = contact && contactShortName(contact);

  return (
    <>
      <div className="client__head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="client-card__logo client__logo" src={client.logo} alt="" width={56} height={56} />
        <div>
          <h2 id={titleId} className={titleClass}>{client.name}</h2>
          <p className="client__meta">
            <span className="client-status" data-status={client.status}>{STATUS_LABEL[client.status]}</span>
            <a href={client.website} target="_blank" rel="noopener noreferrer" className="text-link">
              {displayUrl(client.website)}
            </a>
          </p>
        </div>
      </div>

      <p className="modal__text client__about">{client.about}</p>
      <ul className="client__tags" aria-label="What it does">
        {client.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <h3 className="client__subtitle">{client.status === 'active' ? 'What I’m doing' : 'What I did'}</h3>
      <p className="client__text">{client.work}</p>

      {client.quote && contact && <ClientQuote client={client} onEmail={onEmail} />}

      {/* With a quote, the contact icons sit beside the name instead */}
      {contact && !client.quote && (
        <>
          <h3 className="client__subtitle">{`Ask ${short} about working with me`}</h3>
          {contact.role && <p className="client__text">{`${contact.name}, ${contact.role}`}</p>}
          <div className="modal__options client__contact">
            <button type="button" className="modal__option" onClick={onEmail}>
              <MailIcon size={20} />
              <span>
                <strong>Send an email</strong>
                <span className="modal__option-meta">{email ?? 'Gmail, Outlook or your mail app'}</span>
              </span>
              <span aria-hidden="true" className="modal__arrow">→</span>
            </button>
            {contact.linkedin && (
              <a
                className="modal__option"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('client_linkedin', { client: client.slug })}
              >
                <LinkedInIcon size={20} />
                <span>
                  <strong>LinkedIn</strong>
                  <span className="modal__option-meta">{contact.name} on LinkedIn</span>
                </span>
                <span aria-hidden="true" className="modal__arrow">↗</span>
              </a>
            )}
          </div>
        </>
      )}
    </>
  );
}

export function SeeClientsButton({
  client,
  className = 'text-link',
  children = 'See clients',
}: {
  /** Open straight on this client's details. */
  client?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const open = useContext(ClientsContext);
  return (
    <button type="button" className={className} onClick={() => open(client)}>
      {children}
    </button>
  );
}

/*
 * Small grey icons after a client's name on its card: which ways you can
 * reach them (email, LinkedIn) in the details. Only a hint, not links.
 */
function ContactHints({ client }: { client: Client }) {
  const { contact } = client;
  if (!contact) return null;
  const ways = ['email', contact.linkedin && 'LinkedIn'].filter(Boolean).join(' and ');
  return (
    <span className="client-card__hints" title={`Contact by ${ways}`}>
      <MailIcon size={14} />
      {contact.linkedin && <LinkedInIcon size={13} />}
      <span className="visually-hidden">{`, contact by ${ways}`}</span>
    </span>
  );
}

/**
 * A client's words about working with me, with who said it and icons to
 * reach them: email opens the prefilled email screen, LinkedIn their profile.
 * Used in the client's details and under "Why me" on Services.
 */
export function ClientQuote({ client, onEmail }: { client: Client; onEmail?: () => void }) {
  const open = useContext(ClientsContext);
  if (!client.quote || !client.contact) return null;
  const { contact } = client;
  const short = contactShortName(contact);
  return (
    <figure className="client-quote">
      <blockquote>
        <p>{`“${client.quote}”`}</p>
      </blockquote>
      <figcaption>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={client.logo} alt="" width={24} height={24} className="client-quote__logo" />
        <span>
          <span className="client-quote__name">
            <strong>{contact.name}</strong>
            <button
              type="button"
              className="client-quote__icon"
              onClick={onEmail ?? (() => open(client.slug, true))}
              aria-label={`Email ${short}`}
              title={`Email ${short}`}
            >
              <MailIcon size={15} />
            </button>
            {contact.linkedin && (
              <a
                className="client-quote__icon"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('client_linkedin', { client: client.slug })}
                aria-label={`${contact.name} on LinkedIn`}
                title={`${contact.name} on LinkedIn`}
              >
                <LinkedInIcon size={14} />
              </a>
            )}
          </span>
          <span className="client-quote__role">
            {[contact.role, client.name].filter(Boolean).join(', ')}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
