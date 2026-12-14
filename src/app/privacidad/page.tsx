import type { Metadata } from 'next';
import Link from 'next/link';
import { LEGAL_CONFIG, ROUTES } from '@/lib/constants';
import styles from './legal.module.css';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description:
    'Información sobre cómo se tratan los datos personales en la galería de boda.',
};

export default function PrivacyPolicyPage() {
  const { owner, contactEmail, lastUpdated } = LEGAL_CONFIG;

  return (
    <main className={`page ${styles.page}`}>
      <div className="container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>Información legal</p>
          <h1 className={styles.title}>Política de privacidad</h1>
          <p className={styles.updated}>Última actualización: {lastUpdated}</p>
        </header>

        <article className={`card ${styles.card}`}>
          <section className={styles.section}>
            <h2>Responsable</h2>
            <p>
              El responsable del tratamiento de los datos de esta aplicación es{' '}
              <strong>{owner}</strong>. Para cualquier consulta relacionada con
              la privacidad puedes escribir a{' '}
              <a className={styles.link} href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
              .
            </p>
          </section>

          <section className={styles.section}>
            <h2>Qué datos se tratan</h2>
            <p>
              Esta aplicación permite a los invitados compartir fotografías de la
              boda. Según el uso que hagas del servicio, podemos tratar:
            </p>
            <ul>
              <li>
                Datos de cuenta de Google: nombre, dirección de correo
                electrónico e identificador de cuenta, necesarios para iniciar
                sesión.
              </li>
              <li>
                Contenido que subes: fotografías y metadatos técnicos asociados a
                la subida, como nombre del archivo, fecha y tamaño.
              </li>
              <li>
                Datos técnicos básicos: información necesaria para el
                funcionamiento de la sesión y la seguridad del servicio.
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Finalidad del tratamiento</h2>
            <p>Los datos se utilizan únicamente para:</p>
            <ul>
              <li>Permitir el acceso mediante tu cuenta de Google.</li>
              <li>Subir, mostrar, organizar y compartir las fotos de la boda.</li>
              <li>
                Gestionar permisos de administración, como la moderación o
                eliminación de contenido.
              </li>
              <li>Mantener la seguridad y el correcto funcionamiento del servicio.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Base legal</h2>
            <p>
              La base del tratamiento es el consentimiento que prestas al iniciar
              sesión con Google y al subir fotografías, así como el interés
              legítimo en mantener la seguridad y el funcionamiento de la galería.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Servicios de terceros</h2>
            <p>
              La aplicación utiliza servicios de Google para la autenticación
              (Google Sign-In) y para el almacenamiento de las fotografías
              (Google Drive). El uso de estos servicios también está sujeto a las
              políticas y condiciones de Google.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Cookies y almacenamiento local</h2>
            <p>
              La aplicación utiliza cookies técnicas necesarias para mantener la
              sesión iniciada. También puede usar almacenamiento local del
              navegador para recordar preferencias de la interfaz, como el tema
              visual. No se utilizan cookies publicitarias propias.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Conservación de los datos</h2>
            <p>
              Las fotografías y los datos asociados se conservan mientras sean
              necesarios para la finalidad de la galería de la boda o hasta que
              se solicite su eliminación. Los datos de sesión se conservan durante
              el tiempo necesario para mantener el acceso.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Tus derechos</h2>
            <p>
              Puedes solicitar acceso, rectificación o eliminación de tus datos y
              fotografías, así como oponerte o limitar su tratamiento cuando
              corresponda. Para ejercer estos derechos, contacta en{' '}
              <a className={styles.link} href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
              .
            </p>
          </section>

          <section className={styles.section}>
            <h2>Cambios en esta política</h2>
            <p>
              Esta política puede actualizarse para reflejar cambios en la
              aplicación o en los requisitos legales. La fecha de última
              actualización indicada en esta página será la vigente.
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
