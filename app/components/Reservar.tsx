"use client";
import Image from "next/image";
import { useState } from "react";
import s from "./Reservar.module.css";

export default function Reservar() {
  const [guests, setGuests] = useState(2);
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <section id="reservar" className={s.section}>
      {/* Left — image */}
      <div className={s.imgSide}>
        <Image
          src="/images/sec-evento.jpeg"
          alt="Salón privado de SOLERA"
          fill
          sizes="50vw"
          style={{ objectFit: "cover" }}
          priority={false}
        />
        <div className={s.imgOverlay} />
        <div className={s.imgContent}>
          <span className={`section-eyebrow ${s.imgEyebrow}`}>Reservaciones</span>
          <h2 className={s.imgTitle}>
            Reserva tu
            <br />
            espacio en el jardín
          </h2>
          <p className={s.imgSub}>
            Garantiza tu mesa y disfruta sin prisas. Confirmación
            inmediata por WhatsApp.
          </p>
          <div className={s.imgTags}>
            <span className={s.imgTag}>Hasta 20 personas</span>
            <span className={s.imgTag}>Eventos privados</span>
            <span className={s.imgTag}>Sin cargo extra</span>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className={s.formSide}>
        <div className={s.formHeader} data-reveal data-delay="0">
          <span className={`section-eyebrow ${s.formEyebrow}`}>Reservar mesa</span>
          <h3 className={s.formTitle}>¿Cuándo nos visitas?</h3>
        </div>

        {done ? (
          <div className={s.success} data-reveal data-delay="0">
            <div className={s.successIcon}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className={s.successTitle}>¡Reserva confirmada!</p>
            <p className={s.successSub}>
              En breve recibirás un mensaje de WhatsApp con los detalles de tu reservación.
            </p>
          </div>
        ) : (
          <form className={s.form} onSubmit={handleSubmit} data-reveal data-delay="80">
            {/* Name */}
            <div className={s.field}>
              <label className={s.label} htmlFor="res-name">Nombre completo</label>
              <input
                id="res-name"
                className={s.input}
                type="text"
                placeholder="Tu nombre"
                required
              />
            </div>

            {/* Guests counter */}
            <div className={s.field}>
              <span className={s.label} id="res-guests-label">Número de personas</span>
              <div className={s.counter} role="group" aria-labelledby="res-guests-label">
                <button
                  type="button"
                  className={s.counterBtn}
                  aria-label="Reducir"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                >
                  −
                </button>
                <span className={s.counterVal}>{guests}</span>
                <button
                  type="button"
                  className={s.counterBtn}
                  aria-label="Aumentar"
                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                >
                  +
                </button>
              </div>
            </div>

            {/* Date + Time */}
            <div className={s.row}>
              <div className={s.field}>
                <label className={s.label} htmlFor="res-date">Fecha</label>
                <input
                  id="res-date"
                  className={s.input}
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div className={s.field}>
                <label className={s.label} htmlFor="res-time">Horario</label>
                <select id="res-time" className={s.select} required>
                  <option value="">Selecciona un horario</option>
                  {["12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"].map((t) => (
                    <option key={t} value={t}>{t} hrs</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Notes */}
            <div className={s.field}>
              <label className={s.label} htmlFor="res-notes">Notas especiales <span style={{opacity:.4}}>(opcional)</span></label>
              <textarea
                id="res-notes"
                className={s.textarea}
                placeholder="Alergias, decoración especial, preferencias de mesa…"
              />
            </div>

            <button type="submit" className={s.submit}>
              Confirmar reservación
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
