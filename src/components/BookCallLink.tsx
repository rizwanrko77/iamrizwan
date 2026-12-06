'use client';

import { openBooking } from '@/lib/cal';

/** A text link that opens the Cal.com booking pop-up straight away. */
export default function BookCallLink({
  className = 'text-link text-link--accent',
  children = 'Book a free discovery call →',
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button type="button" className={className} onClick={() => openBooking()}>
      {children}
    </button>
  );
}
