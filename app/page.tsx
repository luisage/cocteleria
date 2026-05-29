import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Nosotros from "./components/Nosotros";
import Carta from "./components/Carta";
import Cocteles from "./components/Cocteles";
import Resenas from "./components/Resenas";
import Reservar from "./components/Reservar";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Nosotros />
        <Carta />
        <Cocteles />
        <Resenas />
        <Reservar />
        <Contacto />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
