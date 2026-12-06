import { spots } from '@/lib/site';
import { SeeClientsButton } from './ClientsModal';

/*
 * "1 of 3 spots open · See clients", in the small monospaced label style.
 * Once a spot is taken, "See clients" opens the clients pop-up. The numbers
 * come from lib/clients.ts.
 */
export default function SpotsOpen({ className = '' }: { className?: string }) {
  const open = Math.max(0, spots.total - spots.taken);
  const text = open === 0 ? `All ${spots.total} spots taken right now` : `${open} of ${spots.total} spots open`;
  return (
    <p className={`spots ${className}`.trim()} data-full={open === 0}>
      <span>{text}</span>
      {spots.taken > 0 && (
        <>
          <span className="spots__sep" aria-hidden="true">
            ·
          </span>
          <SeeClientsButton className="spots__link">See clients</SeeClientsButton>
        </>
      )}
    </p>
  );
}
