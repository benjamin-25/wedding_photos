import Link from "next/link";
import { connection } from "next/server";
import type { Metadata } from "next";
import { CoupleParallax } from "@/components/couple-parallax";
import { ROUTES } from "@/lib/constants";
import { getWeddingConfig } from "@/lib/env";
import styles from "./page.module.css";
import { auth } from "@/auth";
import { canViewGuestList, isAdmin } from "@/lib/access";

export const metadata: Metadata = {
  title: "Fotos Boda Tatiana & Daniel",
};

function formatWeddingDate(value: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function Home() {
  // Sin esto la página se prerenderiza en `next build` y el título y la fecha
  // se congelan con los valores que hubiera en el entorno de compilación:
  // cambiar `WEDDING_TITLE` en el despliegue no se notaba hasta un rebuild.
  await connection();

  const session = await auth();

  const isValidAdmin = isAdmin(session?.user?.email);
  const canSeeGuestList = canViewGuestList(session?.user?.email);

  const { title, date } = getWeddingConfig();
  const dateLabel = formatWeddingDate(date);

  return (
    <main className={styles.page}>
      <CoupleParallax />
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Nuestra Boda</p>
        <h1 className={styles.title}>{title}</h1>
        {dateLabel && <p className={styles.date}>{dateLabel}</p>}
        <p className={styles.date}>
          Queremos ver nuestra boda a través de tus ojos. Sube tus mejores fotos
          de la celebración.
        </p>

        <div className={styles.actions}>
          <Link className="btn btn-primary" href={ROUTES.GALLERY}>
            Ver la galería
          </Link>
          <Link className="btn btn-primary" href={ROUTES.UPLOAD}>
            Subir fotos
          </Link>
          {canSeeGuestList && (
            <Link className="btn btn-primary" href={ROUTES.TABLES}>
              Buscar mi mesa
            </Link>
          )}
          {isValidAdmin && (
            <Link className="btn btn-primary" href={ROUTES.ADMIN}>
              Administrar
            </Link>
          )}
        </div>
      </div>

      <section className={styles.features} aria-label="Cómo funciona">
        <article className="card">
          <span className={styles.step}>1</span>
          <h2>Elige tus fotos</h2>
          <p>
            Desde el móvil. JPEG, PNG, WebP o HEIC de hasta 5&nbsp;MB por
            archivo.
          </p>
        </article>
        <article className="card">
          <span className={styles.step}>2</span>
          <h2>Súbelas aquí mismo</h2>
          <p>
            Se guardan en nuestro Drive privado, así que las fotos no se pierden
            y estaran completamente seguras.
          </p>
        </article>
        <article className="card">
          <span className={styles.step}>3</span>
          <h2>Compartamos todos juntos</h2>
          <p>
            Comparte el enlace o el código QR de la boda con los invitados para
            que las vean al instante.
          </p>
        </article>
      </section>
    </main>
  );
}
