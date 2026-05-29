import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Layer 0 — Background video */}
      <div className={styles.media}>
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/cocktail_mesa.png"
        >
          <source src="/videos/cocktail.mp4" type="video/mp4" />
          {/* Fallback for non-supporting browsers */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/cocktail_mesa.png"
            alt="Tequila Sunrise en copa huracán sobre mesa de madera"
          />
        </video>
      </div>

      {/* Layer 1 — Left-to-right legibility scrim */}
      <div className={styles.scrim} />

      {/* Layer 2 — Cinematic vignette */}
      <div className={styles.vignette} />

      {/* Layer 5 — Hero content */}
      <div className={styles.content}>
        <span className={`${styles.eyebrow} ${styles.reveal} ${styles.d1}`}>
          Jardín · Mediodía hasta la última copa
        </span>

        <h1 className={`${styles.headline} ${styles.reveal} ${styles.d2}`}>
          Donde cada copa
          <br />
          es un <em className={styles.headlineEm}>amanecer</em>
        </h1>

        <p className={`${styles.lede} ${styles.reveal} ${styles.d3}`}>
          Coctelería de autor, hamburguesas a la parrilla y pizzas de horno de
          leña, servidas a la sombra del jardín. Sabor de sobremesa, hora dorada
          todo el día.
        </p>

        <div className={`${styles.tags} ${styles.reveal} ${styles.d4}`}>
          <span className={styles.tag}>Cócteles</span>
          <span className={styles.tag}>Hamburguesas</span>
          <span className={styles.tag}>Pizzas</span>
          <span className={styles.tag}>Papas</span>
        </div>

        <div className={`${styles.ctas} ${styles.reveal} ${styles.d5}`}>
          <a href="#reservar" className={`${styles.btn} ${styles.btnPrimary}`}>
            Reservar mesa
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 8h11M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a href="#carta" className={`${styles.btn} ${styles.btnGhost}`}>
            Ver carta
          </a>
        </div>
      </div>

      {/* Layer 6 — Scroll indicator */}
      <div className={styles.scroll} aria-hidden="true">
        <span className={styles.scrollLabel}>Descubre</span>
        <span className={styles.scrollLine} />
      </div>
    </section>
  );
}
