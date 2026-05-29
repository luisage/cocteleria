import Image from "next/image";
import s from "./Contacto.module.css";

function IconPin() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6.6 10.8A15.8 15.8 0 0013.2 17.4L15.6 15C15.9 14.7 16.3 14.6 16.7 14.8 18 15.3 19.5 15.5 21 15.5c.6 0 1 .4 1 1v3.5C22 21.3 21.3 22 20.5 22 10.8 22 3 14.2 3 4.5 3 3.7 3.7 3 4.5 3H8c.6 0 1 .4 1 1 0 1.5.2 3 .7 4.3.1.4 0 .8-.3 1.1L6.6 10.8z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconFacebook() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function IconWhatsApp() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.13-.17.26-.64.8-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.01-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.01-.39.11-.51.12-.12.25-.29.38-.44.13-.14.17-.25.25-.41.09-.17.04-.31-.02-.44-.07-.13-.56-1.35-.77-1.85-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31s-.88.86-.88 2.1.9 2.43 1.03 2.6 1.78 2.71 4.3 3.8c.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.57.21-1.06.14-1.16-.06-.11-.23-.17-.49-.3z" />
      <path d="M12 2a10 10 0 00-8.6 15.07L2 22l4.9-1.39A10 10 0 1012 2zm0 18.18a8.18 8.18 0 01-4.18-1.15l-.3-.17-3.1.88.89-3.01-.19-.31A8.18 8.18 0 1112 20.18z" />
    </svg>
  );
}

export default function Contacto() {
  const phone = "+525512345678";
  const phoneDisplay = "+52 55 1234 5678";

  return (
    <section id="contacto" className={s.section}>
      <div className={s.inner}>
        {/* Header */}
        <div className={s.header}>
          <div>
            <span className={`section-eyebrow ${s.eyebrow}`} data-reveal data-delay="0">
              Contáctanos
            </span>
            <h2 className={s.title} data-reveal data-delay="100">
              Encuéntranos
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className={s.cards}>
          {/* Dirección */}
          <div className={s.card} data-reveal data-delay="0">
            <div className={s.iconWrap}><IconPin /></div>
            <span className={s.cardLabel}>Dirección</span>
            <div className={s.cardContent}>
              <p className={s.cardMain}>Av. del Jardín 142</p>
              <p className={s.cardSub}>Colonia San Rafael, CDMX</p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className={s.cardLink}
              >
                Ver en mapa
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          {/* Teléfono */}
          <div className={s.card} data-reveal data-delay="70">
            <div className={s.iconWrap}><IconPhone /></div>
            <span className={s.cardLabel}>Teléfono</span>
            <div className={s.cardContent}>
              <a href={`tel:${phone}`} className={s.cardMain} style={{ textDecoration: "none", color: "inherit" }}>
                {phoneDisplay}
              </a>
              <p className={s.cardSub}>Llamadas y mensajes</p>
              <a
                href={`https://wa.me/${phone.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={s.cardLink}
              >
                <IconWhatsApp />
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          {/* Horarios */}
          <div className={s.card} data-reveal data-delay="140">
            <div className={s.iconWrap}><IconClock /></div>
            <span className={s.cardLabel}>Horarios</span>
            <div className={s.cardContent}>
              <div className={s.hours}>
                <div className={s.hourRow}>
                  <span className={s.hourDay}>Lun – Jue</span>
                  <span className={s.hourTime}>12:00 – 00:00</span>
                </div>
                <div className={s.hourRow}>
                  <span className={s.hourDay}>Vie – Sáb</span>
                  <span className={s.hourTime}>12:00 – 02:00</span>
                </div>
                <div className={s.hourRow}>
                  <span className={s.hourDay}>Domingo</span>
                  <span className={s.hourTime}>12:00 – 22:00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Redes sociales */}
          <div className={s.card} data-reveal data-delay="210">
            <div className={s.iconWrap}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="1.7" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </div>
            <span className={s.cardLabel}>Redes sociales</span>
            <div className={s.cardContent}>
              <p className={s.cardSub}>@solera.cocteleria</p>
              <div className={s.socials}>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.socialLink}
                  aria-label="Visitar Facebook de SOLERA"
                >
                  <IconFacebook />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.socialLink}
                  aria-label="Visitar Instagram de SOLERA"
                >
                  <IconInstagram />
                </a>
                <a
                  href={`https://wa.me/${phone.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.socialLink}
                  aria-label="Abrir WhatsApp de SOLERA"
                >
                  <IconWhatsApp />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Banner image */}
        <div className={s.banner} data-reveal data-delay="80">
          <Image
            src="/images/cocteleria.jpg"
            alt="Selección de cócteles de SOLERA"
            fill
            sizes="(max-width:768px) 100vw, 1300px"
            style={{ objectFit: "cover" }}
          />
          <div className={s.bannerOverlay} />
          <div className={s.bannerText}>
            <p className={s.bannerTitle}>
              Siempre hay un cóctel<br />esperándote en el <em>jardín</em>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
