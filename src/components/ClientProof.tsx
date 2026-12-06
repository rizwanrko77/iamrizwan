import { activeClients } from '@/lib/clients';
import { SeeClientsButton } from './ClientsModal';

/*
 * "Now building the sales team at [logo] Schoolites ERP": proof that's on
 * the page without a click. Each name opens that client's details in the
 * clients pop-up. Shows nothing while there are no active clients.
 */
export default function ClientProof() {
  if (activeClients.length === 0) return null;
  return (
    <p className="client-proof">
      Now building the sales {activeClients.length === 1 ? 'team' : 'teams'} at{' '}
      {activeClients.map((c, i) => (
        <span key={c.slug}>
          {i > 0 && (i === activeClients.length - 1 ? ' and ' : ', ')}
          <SeeClientsButton client={c.slug} className="client-proof__name">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.logo} alt="" width={22} height={22} className="client-proof__logo" />
            {c.name}
          </SeeClientsButton>
        </span>
      ))}
    </p>
  );
}
