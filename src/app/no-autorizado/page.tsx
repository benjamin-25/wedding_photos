import type { Metadata } from 'next';
import Link from 'next/link';
import { auth, signOut } from '@/auth';
import { canUpload } from '@/lib/access';
import { ROUTES } from '@/lib/constants';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Sin acceso',
};

/**
 * Aterrizaje de quien tiene sesión pero no puede estar donde ha pedido estar.
 *
 * Hay dos casos:
 *
 * 1. **Una cuenta con sesión válida pero sin permiso para esa sección.** Puede
 *    subir fotos, pero la sección solicitada está reservada.
 * 2. **Una sesión sin email**, a la que ni /upload deja pasar (sin email no
 *    hay rol posible). Es casi teórico, pero existe y hay que poder
 *    explicárselo.
 *
 * Esta página no redirige a /login porque `auth()` seguiría viendo la sesión
 * viva y podría generar un bucle.
 */
export default async function UnauthorizedPage() {
  const session = await auth();
  const email = session?.user?.email ?? null;
  const isGuest = email !== null && canUpload(email);

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>
          {isGuest ? 'Sin acceso a esta sección' : 'Tu cuenta no tiene acceso'}
        </h1>

        {isGuest ? (
          <>
            <p className={styles.text}>
              {`Has entrado como ${email}, pero esta sección no está disponible para tu cuenta.`}
            </p>

            <p className={styles.text}>
              Puedes seguir subiendo tus fotos cuando quieras.
            </p>
          </>
        ) : (
          <>
            <p className={styles.text}>
              {email
                ? `Has entrado como ${email}, pero esta cuenta no puede subir fotos.`
                : 'Esta cuenta no puede subir fotos.'}
            </p>

            <p className={styles.text}>
              Revisa que la dirección con la que entras sea la misma que usan
              los demás invitados. Si crees que es un error, pídaselo a los
              novios.
            </p>
          </>
        )}

        <div className={styles.actions}>
          {isGuest && (
            <Link className="btn btn-primary" href={ROUTES.UPLOAD}>
              Subir mis fotos
            </Link>
          )}

          {session?.user && (
            <form action={async () => {
              'use server';
              await signOut({ redirectTo: ROUTES.LOGIN });
            }}>
              <button className="btn btn-ghost" type="submit">
                Entrar con otra cuenta
              </button>
            </form>
          )}

          <Link className="btn btn-ghost" href={ROUTES.GALLERY}>
            Ver la galería
          </Link>
        </div>
      </div>
    </main>
  );
}
