"use client";
import { useEffect, useState } from "react";
import s from "./Nav.module.css";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`${s.nav} ${scrolled ? s.scrolled : ""}`}>
      <a className={s.brand} href="/">
        <span className={s.mark}>
          SOLERA<sup>&#9728;</sup>
        </span>
        <span className={s.kicker}>Coctelería &amp; Cocina</span>
      </a>

      <div className={s.links}>
        <a href="#carta"     className={s.link}>Carta</a>
        <a href="#cocteles"  className={s.link}>Cócteles</a>
        <a href="#nosotros"  className={s.link}>Nosotros</a>
        <a href="#contacto"  className={s.link}>Contacto</a>
      </div>

      <a href="#reservar" className={s.cta}>Reservar</a>
    </nav>
  );
}
