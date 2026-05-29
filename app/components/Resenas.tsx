import s from "./Resenas.module.css";

const reviews = [
  {
    name: "Ana M.",
    initials: "A",
    date: "Abril 2025",
    stars: 5,
    text: "La mejor coctelería que he visitado. El ambiente es increíble y los cócteles son de otro nivel. El jardín de noche es simplemente mágico.",
  },
  {
    name: "Carlos R.",
    initials: "C",
    date: "Marzo 2025",
    stars: 5,
    text: "Las hamburguesas son espectaculares y los cócteles son súper creativos. Un lugar único donde cada detalle está pensado. Ya volveré pronto.",
  },
  {
    name: "María L.",
    initials: "M",
    date: "Mayo 2025",
    stars: 5,
    text: "Vinimos a celebrar un cumpleaños y fue perfecto. El equipo es muy atento, la carta deliciosa y el ambiente cálido. Altamente recomendado.",
  },
  {
    name: "Javier T.",
    initials: "J",
    date: "Febrero 2025",
    stars: 5,
    text: "El Solera Sunset es el mejor cóctel que he probado en mucho tiempo. La pizza de hongo y trufa, una obra de arte. Lugar imprescindible.",
  },
  {
    name: "Sofía P.",
    initials: "S",
    date: "Abril 2025",
    stars: 5,
    text: "Ambiente hermoso, atención de primera clase. Las papas en cuñas son completamente adictivas. Lo único malo fue tener que marcharse.",
  },
  {
    name: "Roberto K.",
    initials: "R",
    date: "Mayo 2025",
    stars: 5,
    text: "Una experiencia gastronómica completa. Del cóctel de bienvenida al último sorbo, todo impecable. El jardín al atardecer es otro mundo.",
  },
];

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M10 1l2.4 6.5H19l-5.4 4 2 6.5L10 14l-5.6 4 2-6.5L1 7.5h6.6z" />
    </svg>
  );
}

export default function Resenas() {
  return (
    <section className={s.section}>
      <div className={s.header}>
        <span
          className={`section-eyebrow ${s.eyebrow}`}
          data-reveal
          data-delay="0"
        >
          Lo que dicen de nosotros
        </span>
        <h2 className={s.title} data-reveal data-delay="100">
          Cada mesa, una historia
        </h2>
        <div className={s.rating} data-reveal data-delay="180">
          <div className={s.stars} aria-label="4.9 de 5 estrellas">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className={s.star} />
            ))}
          </div>
          <span className={s.ratingText}>4.9 · +200 reseñas verificadas</span>
        </div>
      </div>

      <div className={s.grid}>
        {reviews.map((r, i) => (
          <article
            key={r.name}
            className={s.card}
            data-reveal
            data-delay={String(i * 70)}
          >
            <span className={s.quote} aria-hidden="true">&ldquo;</span>
            <div className={s.cardStars} aria-label={`${r.stars} estrellas`}>
              {Array.from({ length: r.stars }).map((_, j) => (
                <StarIcon key={j} className={s.cardStar} />
              ))}
            </div>
            <p className={s.cardText}>{r.text}</p>
            <div className={s.cardFooter}>
              <div className={s.avatar} aria-hidden="true">{r.initials}</div>
              <div>
                <p className={s.cardName}>{r.name}</p>
                <p className={s.cardDate}>{r.date}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
