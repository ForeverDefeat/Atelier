import React from "react";
import "../styles/why.css";

export default function WhyChooseUs() {
  const items = [
    { icon: "lucide:gem", title: "Diseños Elegantes y Exclusivos", desc: "Piezas únicas curadas por diseñadores destacados." },
    { icon: "lucide:clock", title: "Entrega a Tiempo", desc: "Entrega garantizada exactamente cuando se necesita." },
    { icon: "lucide:smile", title: "Servicio Personalizado", desc: "Estilistas trabajan uno a uno para encontrar la mejor opción." },
    { icon: "lucide:tag", title: "Lujo Asequible", desc: "Moda de alta gama sin la alta etiqueta de precio." },
  ];

  return (
    <section className="why-section">
      <div className="container">
        <h2 className="section-title">¿Por qué elegirnos?</h2>
        <p className="section-subtitle">Estamos comprometidos a hacer que tus momentos especiales sean sin estrés y hermosos.</p>
        <div className="why-grid">
          {items.map((item, i) => (
            <div className="why-item" key={i}>
              <div className="why-icon">
                <iconify-icon icon={item.icon} style={{ fontSize: 24, color: "currentColor" }}></iconify-icon>
              </div>
              <div className="why-content">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}