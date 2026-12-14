import { useState, type ReactElement } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import styles from "./App.module.css";

export function App(): ReactElement {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <div className={styles.hero}>
          <img src={heroImg} className={styles.base} width="170" height="179" alt="" />
          <img src={reactLogo} className={styles.framework} alt="React logo" />
          <img src={viteLogo} className={styles.vite} alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button type="button" className={styles.counter} onClick={() => setCount((c) => c + 1)}>
          Count is {count}
        </button>
      </section>

      <div className={styles.ticks} />

      <section id="next-steps">
        <div id="docs">
          <svg className={styles.icon} role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon" />
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
        </div>
      </section>
    </>
  );
}
