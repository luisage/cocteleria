import Image from "next/image";
import s from "./Cocteles.module.css";

const cocktails = [
  {
    img: "/images/coctel1.png",
    name: "Solera Sunset",
    ingredients: "Ron blanco, granadina, jugo de naranja, espuma cítrica",
    price: "$165",
    tag: "Firma",
    badge: "Signature",
  },
  {
    img: "/images/coctel2.webp",
    name: "Jardín de Flores",
    ingredients: "Gin botánico, flor de saúco, pomelo, flores comestibles, hielo artesanal",
    price: "$175",
    tag: "Gin",
  },
  {
    img: "/images/coctel-rosa.jpg",
    name: "Rosa Nuvola",
    ingredients: "Vodka de frambuesa, limón fresco, clara de huevo, espuma de rosas",
    price: "$170",
    tag: "Vodka",
  },
  {
    img: "/images/coctel-martini.jpg",
    name: "Martini Seco",
    ingredients: "Vodka premium, vermut seco, tres aceitunas, twist de limón",
    price: "$155",
    tag: "Clásico",
  },
  {
    img: "/images/coctel-blue.jpg",
    name: "Blue Lagoon",
    ingredients: "Vodka, Blue Curaçao, jugo de limón, soda, menta fresca",
    price: "$160",
    tag: "Refrescante",
  },
  {
    img: "/images/coctel-limon.jpg",
    name: "Limón Fresco",
    ingredients: "Tequila blanco, jugo de limón, jengibre, menta, sal de gusano",
    price: "$155",
    tag: "Tequila",
  },
];

export default function Cocteles() {
  return (
    <section id="cocteles" className={s.section}>
      <header className={s.header}>
        <span
          className={`section-eyebrow ${s.eyebrow}`}
          data-reveal
          data-delay="0"
        >
          Nuestros Cócteles
        </span>
        <h2 className={s.title} data-reveal data-delay="100">
          El arte en
          <br />
          cada <em>copa</em>
        </h2>
        <p className={s.sub} data-reveal data-delay="200">
          Recetas de autor elaboradas con destilados premium, frutas de
          temporada y técnicas de barra contemporáneas.
        </p>
      </header>

      <div className={s.grid}>
        {cocktails.map((c, i) => (
          <article
            key={c.name}
            className={s.card}
            data-reveal
            data-delay={String(i * 80)}
          >
            <div className={s.imgWrap}>
              <Image
                src={c.img}
                alt={c.name}
                fill
                sizes="(max-width:600px) 100vw, (max-width:1024px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
              />
              {c.badge && <span className={s.badge}>{c.badge}</span>}
            </div>
            <div className={s.cardBody}>
              <h3 className={s.cardName}>{c.name}</h3>
              <p className={s.cardIngredients}>{c.ingredients}</p>
              <div className={s.cardFooter}>
                <span className={s.cardPrice}>{c.price}</span>
                <span className={s.cardTag}>{c.tag}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className={s.cta} data-reveal data-delay="100">
        <a href="#carta" className={s.ctaBtn}>
          Ver carta completa
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
