import Link from "next/link";
import { Logo } from "@/libs/assets/icons";
import styles from "./Brand.module.css";

function Brand() {
  return (
    <Link className={styles.brand} href="/" aria-label="Supportly AI home">
      <span className={styles.mark}>
        <Logo size={17} />
      </span>
      <span className={styles.name}>
        supportly<span> AI</span>
      </span>
    </Link>
  );
}

export { Brand };
