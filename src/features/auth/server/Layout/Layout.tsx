import type { ReactNode } from "react";
import { Brand } from "../Brand";
import styles from "./Layout.module.css";

function Layout({ children }: { children: ReactNode }) {
  return (
    <main className={styles.root}>
      <div className={`${styles.orbit} ${styles.orbitOne}`} />
      <div className={`${styles.orbit} ${styles.orbitTwo}`} />
      <div className={`${styles.beam} ${styles.beamOne}`} />
      <div className={`${styles.beam} ${styles.beamTwo}`} />
      <div className={styles.noise} />
      <section className={styles.card} aria-label="Supportly AI authentication">
        <Brand />
        {children}
      </section>
      <p className={styles.caption}>A calmer workspace for exceptional support.</p>
    </main>
  );
}

export { Layout };
