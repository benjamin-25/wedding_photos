import type { Metadata } from 'next';
import Link from 'next/link';
import { LEGAL_CONFIG, ROUTES } from '@/lib/constants';
import styles from './legal.module.css';

export const metadata: Metadata = {
  title: 'Condiciones del servicio',
  description:
    'Condiciones de uso de la galería de boda para invitados y administradores.',
};

export default function TermsPage() {
  const { owner, contactEmail, lastUpdated } = LEGAL_CONFIG;

  return (
    <main className={`page ${styles.page}`}>
      <div className="container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>Información legal</p>
          <h1 className={styles.title}>Condiciones del servicio</h1>
          <p className={styles.updated}>Última actualización: {lastUpdated}</p>
        </header>

        <article className={`card ${styles.card}`}>
          <section className={styles.section}>
            <h2>Objeto</h2>
            <p>
              Estas condiciones regulan el uso de la galería fotográfica de boda
              gestionada por <strong>{owner}</strong>. La aplicación permite a
              los invitados autenticados subir y visualizar fotografías
              relacionadas con el evento.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Acceso y cuentas</h2>
            <p>
              Para subir contenido es necesario iniciar sesión con una cuenta de
              Google válida. Eres responsable del uso que se haga de tu cuenta y
              de la información o imágenes que compartas a través del servicio.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Uso permitido</h2>
            <p>Al usar esta aplicación te comprometes a:</p>
            <ul>
              <li>Subir únicamente fotografías relacionadas con la boda.</li>
              <li>No subir contenido ilegal, ofensivo o que vulnera derechos de terceros.</li>
              <li>
                No intentar acceder sin autorización a áreas, datos o funciones
                reservadas a la administración.
              </li>
              <li>
                No interferir con el funcionamiento normal del servicio ni
                realizar usos abusivos.
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Contenido subido por usuarios</h2>
            <p>
              Conservas la titularidad de las fotografías que subes. Al
              publicarlas en la galería, otorgas a {owner} una autorización
              limitada para almacenarlas, mostrarlas y gestionarlas dentro de la
              aplicación con la única finalidad de compartir los recuerdos del
              evento.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Moderación y retirada de contenido</h2>
            <p>
              {owner} puede retirar o limitar el acceso a contenido que incumpla
              estas condiciones, que resulte inapropiado o que pueda generar
              riesgos para los participantes o para el servicio.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Disponibilidad del servicio</h2>
            <p>
              La aplicación se ofrece de forma gratuita y con la intención de
              facilitar la recopilación de recuerdos del evento. No se garantiza
              la disponibilidad ininterrumpida del servicio ni la ausencia de
              errores, aunque se procurará mantener su correcto funcionamiento.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Limitación de responsabilidad</h2>
            <p>
              {owner} no se responsabiliza de pérdidas de datos, incidencias de
              servicios de terceros o usos indebidos realizados por otros
              usuarios, en la medida permitida por la normativa aplicable.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Privacidad</h2>
            <p>
              El tratamiento de datos personales se describe en la{' '}
              <Link className={styles.link} href={ROUTES.PRIVACY}>
                Política de privacidad
              </Link>
              .
            </p>
          </section>

          <section className={styles.section}>
            <h2>Contacto</h2>
            <p>
              Si tienes dudas sobre estas condiciones o necesitas solicitar la
              retirada de contenido, puedes contactar en{' '}
              <a className={styles.link} href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
              .
            </p>
          </section>
        </article>

        <div className={styles.back}>
          <Link className="btn btn-ghost" href={ROUTES.HOME}>
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
