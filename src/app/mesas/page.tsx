import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { canViewGuestList } from '@/lib/access';
import { GuestTableFinder } from '@/components/guest-table-finder';
import { ROUTES } from '@/lib/constants';
import guests from '@/data/guests.json';
import styles from './page.module.css';

type Guest = {
  name: string;
  table: string;
};

export const metadata: Metadata = {
  title: 'Mesas',
  description: 'Busca tu nombre para encontrar tu mesa asignada.',
};

export default async function TablesPage() {
  const session = await auth();
  if (!canViewGuestList(session?.user?.email)) {
    redirect(ROUTES.UNAUTHORIZED);
  }

  const list = (guests as Guest[]).filter(
    (guest) =>
      typeof guest?.name === 'string' &&
      guest.name.trim().length > 0 &&
      typeof guest?.table === 'string' &&
      guest.table.trim().length > 0,
  );

  return (
    <main className={`page ${styles.page}`}>
      <div className="container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>Invitados</p>
          <h1 className={styles.title}>Encuentra tu mesa</h1>
          <p className={styles.subtitle}>
            Escribe tu nombre para ver la mesa que te corresponde.
          </p>
        </header>

        <GuestTableFinder guests={list} />

        <div className={styles.back}>
          <Link className="btn btn-ghost" href={ROUTES.HOME}>
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
