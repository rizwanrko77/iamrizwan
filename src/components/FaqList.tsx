'use client';

import { useRef, useState } from 'react';

type Faq = { q: string; a: string };

/*
 * The FAQ: a heading with an "Expand all / Collapse all" link on its right,
 * then one collapsible row per question. Rows can still be opened one by one;
 * the link always offers whichever action makes sense next.
 */
export default function FaqList({ faqs, id = 'faq', title = 'Questions' }: { faqs: Faq[]; id?: string; title?: string }) {
  const listRef = useRef<HTMLDivElement>(null);
  const [openCount, setOpenCount] = useState(0);
  const allOpen = openCount === faqs.length;

  const countOpen = () => setOpenCount(listRef.current?.querySelectorAll('details[open]').length ?? 0);

  const toggleAll = () => {
    listRef.current?.querySelectorAll('details').forEach((d) => {
      d.open = !allOpen;
    });
    countOpen();
  };

  return (
    <>
      <div className="faq__head">
        <h2 id={id} className="section__title">{title}</h2>
        <button type="button" className="faq__toggle" onClick={toggleAll} aria-controls={`${id}-list`}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <div className="faq" id={`${id}-list`} ref={listRef}>
        {faqs.map((f) => (
          <details key={f.q} onToggle={countOpen}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
