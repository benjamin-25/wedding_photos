'use client';

import { useMemo, useState } from 'react';
import styles from './guest-table-finder.module.css';

type Guest = {
  name: string;
  table: string;
};

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function GuestTableFinder({ guests }: { guests: Guest[] }) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];
    return guests.filter((guest) => normalize(guest.name).includes(normalizedQuery));
  }, [guests, query]);

  const hasQuery = normalize(query).length > 0;

  return (
    <section className={`card ${styles.card}`} aria-label="Buscador de mesas">
      <div className={styles.field}>
        <label className={styles.label} htmlFor="guest-search">
          Nombre del invitado
        </label>
        <input
          id="guest-search"
          className={styles.input}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ej. Ana García"
          autoComplete="off"
        />
      </div>

      <div className={styles.results} aria-live="polite">
        {!hasQuery ? (
          <p className={styles.hint}>Ingresa un nombre para ver la mesa asignada.</p>
        ) : results.length === 0 ? (
          <p className={styles.hint}>
            No se encontró ese nombre. Revisa la escritura o prueba con nombre y apellido.
          </p>
        ) : (
          <ul className={styles.list}>
            {results.map((guest) => (
              <li key={`${guest.name}-${guest.table}`} className={styles.item}>
                <span className={styles.name}>{guest.name}</span>
                <span className={styles.table}>{guest.table}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className={styles.count}>{guests.length} invitados en la lista</p>
    </section>
  );
}
