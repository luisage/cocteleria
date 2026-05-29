import Image from "next/image";
import s from "./Carta.module.css";

const menu = [
  {
    cat: "Hamburguesas",
    img: "/images/hamburguesa.jpg",
    imgAlt: "Hamburguesa de SOLERA",
    items: [
      { name: "La Clásica", desc: "Carne de res 200g, lechuga, tomate, cebolla caramelizada, salsa especial", price: "$180" },
      { name: "Solera Crispy", desc: "Pollo crujiente, jalapeños, coleslaw, mayonesa chipotle", price: "$175" },
      { name: "La Doble", desc: "Doble carne, doble queso, bacon crujiente, pepinillos", price: "$215" },
      { name: "Veggie Garden", desc: "Medallón de vegetales, aguacate, rúgula, tomate cherry, hummus", price: "$170" },
    ],
  },
  {
    cat: "Pizzas",
    img: "/images/pizza.jpg",
    imgAlt: "Pizza de SOLERA",
    items: [
      { name: "Margherita Classica", desc: "Salsa de tomate, mozzarella fresca, albahaca, aceite de oliva", price: "$195" },
      { name: "Pepperoni Fuego", desc: "Pepperoni, jalapeños, queso mozzarella, orégano fresco", price: "$210" },
      { name: "Prosciutto e Fichi", desc: "Jamón serrano, higos, rúgula fresca, parmesano rallado", price: "$225" },
      { name: "Funghi Truffle", desc: "Setas mixtas, aceite de trufa blanca, queso de cabra, tomillo", price: "$220" },
    ],
  },
  {
    cat: "Papas & Extras",
    img: "/images/papas.jpg",
    imgAlt: "Papas de SOLERA",
    items: [
      { name: "Papas a la francesa", desc: "Sal marina y mezcla de hierbas frescas", price: "$85" },
      { name: "Papas en cuñas", desc: "Con cheddar fundido y crema ácida", price: "$95" },
      { name: "Onion rings", desc: "Cebolla empanizada, salsa ranch artesanal", price: "$90" },
      { name: "Alitas BBQ", desc: "8 piezas, salsa BBQ de cocción lenta, dip de queso azul", price: "$165" },
    ],
  },
];

export default function Carta() {
  return (
    <section id="carta" className={s.section}>
      {/* Header */}
      <div className={s.header}>
        <div className={s.headerText}>
          <span className={`section-eyebrow ${s.eyebrow}`} data-reveal data-delay="0">
            Nuestra Carta
          </span>
          <h2 className={s.title} data-reveal data-delay="100">
            De la cocina
            <br />
            al <em>jardín</em>
          </h2>
        </div>
        <p className={s.headerSub} data-reveal data-delay="200">
          Elaborado con ingredientes frescos, cada platillo pensado
          para compartir bajo el sol o al caer la noche.
        </p>
      </div>

      {/* Grid */}
      <div className={s.grid}>
        {menu.map((cat, ci) => (
          <div key={cat.cat} className={s.row}>
            {/* Category */}
            <div
              className={s.category}
              data-reveal
              data-delay={String(ci * 80)}
            >
              <div className={s.catHeader}>
                <h3 className={s.catName}>{cat.cat}</h3>
                <span className={s.catLine} aria-hidden="true" />
              </div>
              <div className={s.items}>
                {cat.items.map((item) => (
                  <div key={item.name} className={s.item}>
                    <div>
                      <p className={s.itemName}>{item.name}</p>
                      <p className={s.itemDesc}>{item.desc}</p>
                    </div>
                    <span className={s.itemPrice}>{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sticky image for this category */}
            <div className={s.imageCol} data-reveal data-dir="right" data-delay={String(ci * 80 + 40)}>
              <div className={s.imgWrap}>
                <Image
                  src={cat.img}
                  alt={cat.imgAlt}
                  fill
                  sizes="380px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
