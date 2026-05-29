import Image from "next/image";
import s from "./Nosotros.module.css";

export default function Nosotros() {
  return (
    <section id="nosotros" className={s.section}>
      <div className={s.inner}>
        {/* Text column */}
        <div className={s.textCol}>
          <span
            className={`section-eyebrow ${s.eyebrow}`}
            data-reveal
            data-delay="0"
          >
            Quiénes somos
          </span>

          <h2 className={s.title} data-reveal data-delay="100">
            Un rincón donde
            <br />
            el tiempo se <em>detiene</em>
          </h2>

          <div className={s.body} data-reveal data-delay="200">
            <p>
              Somos un espacio a cielo abierto donde la buena comida, los
              cócteles artesanales y la compañía se encuentran en un solo lugar.
              Nacimos con una idea sencilla: crear un rincón donde las personas
              pudieran desconectarse, disfrutar y crear recuerdos alrededor de
              una mesa.
            </p>
            <p>
              Nuestra carta combina cócteles preparados con dedicación junto a
              una selección de platillos pensados para compartir — hamburguesas
              jugosas, pizzas recién horneadas, papas a la francesa y mucho más.
              Porque creemos que una buena bebida siempre sabe mejor acompañada
              de buena comida.
            </p>
            <p>
              Ven, siéntate, pide lo que se te antoje y quédate el tiempo que
              quieras. Este lugar es tuyo.
            </p>
          </div>

          <div className={s.stats} data-reveal data-delay="320">
            <div className={s.stat}>
              <span className={s.statNum}>100%</span>
              <span className={s.statLabel}>Cócteles de autor</span>
            </div>
            <div className={s.stat}>
              <span className={s.statNum}>Jardín</span>
              <span className={s.statLabel}>Cielo abierto</span>
            </div>
            <div className={s.stat}>
              <span className={s.statNum}>Todo el día</span>
              <span className={s.statLabel}>Hora dorada</span>
            </div>
          </div>
        </div>

        {/* Image column */}
        <div className={s.imageCol} data-reveal data-dir="right" data-delay="80">
          <div className={s.imgMain}>
            <Image
              src="/images/sec-jardin.webp"
              alt="Jardín exterior de SOLERA Coctelería"
              fill
              sizes="(max-width:900px) 100vw, 50vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
            <div className={s.tag}>
              <span className={s.tagText}>Jardín · Cielo abierto</span>
            </div>
          </div>

          <div className={s.imgSecondary}>
            <Image
              src="/images/sec-terraza.jpg"
              alt="Terraza de SOLERA"
              fill
              sizes="(max-width:900px) 100vw, 50vw"
              style={{ objectFit: "cover", objectPosition: "center top" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
