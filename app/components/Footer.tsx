import s from "./Footer.module.css";

function IconFacebook() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.top}>
          {/* Brand */}
          <div className={s.brand}>
            <a href="/" className={s.logo}>
              <span className={s.logoMark}>
                SOLERA<sup>&#9728;</sup>
              </span>
            </a>
            <p className={s.tagline}>
              Coctelería de autor, hamburguesas a la parrilla y pizzas de horno
              de leña, servidas a la sombra del jardín. Hora dorada todo el día.
            </p>
            <div className={s.socialRow}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={s.social}
                aria-label="Facebook de SOLERA"
              >
                <IconFacebook />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={s.social}
                aria-label="Instagram de SOLERA"
              >
                <IconInstagram />
              </a>
            </div>
          </div>

          {/* Column: Menú */}
          <nav className={s.col}>
            <p className={s.colTitle}>Menú</p>
            <div className={s.colLinks}>
              <a href="#carta"    className={s.colLink}>Carta completa</a>
              <a href="#cocteles" className={s.colLink}>Cócteles</a>
              <a href="#carta"    className={s.colLink}>Hamburguesas</a>
              <a href="#carta"    className={s.colLink}>Pizzas</a>
              <a href="#carta"    className={s.colLink}>Papas &amp; Extras</a>
            </div>
          </nav>

          {/* Column: Visítanos */}
          <div className={s.col}>
            <p className={s.colTitle}>Visítanos</p>
            <div className={s.colLinks}>
              <a href="#nosotros"  className={s.colLink}>Nosotros</a>
              <a href="#reservar"  className={s.colLink}>Reservar mesa</a>
              <a href="#contacto"  className={s.colLink}>Contacto</a>
              <a
                href="https://wa.me/525512345678"
                target="_blank"
                rel="noopener noreferrer"
                className={s.colLink}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className={s.bottom}>
          <p className={s.copy}>
            &copy; {year} SOLERA Coctelería &amp; Cocina. Todos los derechos reservados.
          </p>
          <div className={s.legal}>
            <a href="#" className={s.legalLink}>Aviso de privacidad</a>
            <a href="#" className={s.legalLink}>Términos de uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
