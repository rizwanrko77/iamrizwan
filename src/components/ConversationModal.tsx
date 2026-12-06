'use client';

import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useEmail } from '@/lib/useEmail';
import { openBooking } from '@/lib/cal';
import { track } from '@/lib/analytics';
import ContactForm from './ContactForm';
import EmailOptions from './EmailOptions';
import { CalendarIcon, CloseIcon, FormIcon, MailIcon } from './Icons';

/*
 * "Start a conversation" pop-up. Any StartConversationButton opens it.
 * It starts with three options (email, book a call, contact form).
 * Email and the form each have their own screen, with a way back.
 * Uses the native <dialog> element: Escape closes it and focus stays inside.
 */

type View = 'options' | 'email' | 'form';

const ModalContext = createContext<(view?: View) => void>(() => {});

export function ConversationProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<View>('options');
  // Joined in the browser only, so the address isn't in the page HTML
  const email = useEmail();
  // After a successful send, the next opening gets a fresh, empty form
  const sentRef = useRef(false);
  const [formKey, setFormKey] = useState(0);
  // Hides the form heading so the thank-you message stands on its own
  const [sent, setSent] = useState(false);

  const open = useCallback((startAt: View = 'options') => {
    track('conversation_open', { start: startAt });
    if (sentRef.current) {
      sentRef.current = false;
      setSent(false);
      setFormKey((k) => k + 1);
    }
    setView(startAt);
    dialogRef.current?.showModal();
  }, []);
  const close = useCallback(() => dialogRef.current?.close(), []);

  const back = (
    <button type="button" className="modal__back" onClick={() => setView('options')}>
      ← All options
    </button>
  );

  return (
    <ModalContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className="modal"
        aria-labelledby="modal-title"
        onClick={(e) => {
          // Close when the backdrop (the dialog element itself) is clicked
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="modal__panel">
          <button type="button" className="modal__close" onClick={close} aria-label="Close">
            <CloseIcon />
          </button>

          {view === 'options' && (
            <>
              <p className="label">Start a conversation</p>
              <h2 id="modal-title" className="modal__title">Tell me what you&apos;re building.</h2>
              <p className="modal__text">Pick whichever is easiest. I read everything myself and reply personally.</p>
              <div className="modal__options">
                <button type="button" className="modal__option" onClick={() => setView('email')}>
                  <MailIcon size={20} />
                  <span>
                    <strong>Send an email</strong>
                    <span className="modal__option-meta">{email ?? 'Gmail, Outlook or your mail app'}</span>
                  </span>
                  <span aria-hidden="true" className="modal__arrow">→</span>
                </button>
                <button
                  type="button"
                  className="modal__option"
                  onClick={() => {
                    close();
                    openBooking();
                  }}
                >
                  <CalendarIcon size={20} />
                  <span>
                    <strong>Book a meeting</strong>
                    <span className="modal__option-meta">Pick a time that suits you</span>
                  </span>
                  <span aria-hidden="true" className="modal__arrow">→</span>
                </button>
                <button type="button" className="modal__option" onClick={() => setView('form')}>
                  <FormIcon size={20} />
                  <span>
                    <strong>Contact form</strong>
                    <span className="modal__option-meta">Tell me about your product and I&apos;ll reply by email</span>
                  </span>
                  <span aria-hidden="true" className="modal__arrow">→</span>
                </button>
              </div>
            </>
          )}

          {view === 'email' && (
            <>
              {back}
              <h2 id="modal-title" className="modal__title">Send me an email.</h2>
              <p className="modal__text">
                Write to <strong>{email ?? 'me'}</strong> from wherever you usually send email.
              </p>
              <EmailOptions onDone={close} />
            </>
          )}

          {view === 'form' && !sent && (
            <>
              {back}
              <h2 id="modal-title" className="modal__title">Tell me what you&apos;re building.</h2>
              <p className="modal__text">A few quick questions so I can reply with something useful.</p>
            </>
          )}

          {/* Kept mounted on other screens so typed answers aren't lost */}
          <div hidden={view !== 'form'}>
            <ContactForm key={formKey} onDone={close} onSent={() => {
                track('contact_form_sent');
                sentRef.current = true;
                setSent(true);
              }} />
          </div>
        </div>
      </dialog>
    </ModalContext.Provider>
  );
}

export function StartConversationButton({
  className = 'button',
  children = 'Start conversation',
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const open = useContext(ModalContext);
  return (
    <button type="button" className={className} onClick={() => open()}>
      {children}
    </button>
  );
}

/** Opens the pop-up straight on one screen (used by the sidebar icons). */
export function useOpenConversation() {
  return useContext(ModalContext);
}
