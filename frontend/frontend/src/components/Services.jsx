import React from "react";
import "../styles/services.css";

export default function Services() {
  const services = [
    { icon: "lucide:shopping-bag", title: "Alquiler de Vestidos", desc: "Accede a nuestra colección curada de vestidos de diseñador a un precio fraccionado del precio de venta al por menor." },
    { icon: "lucide:scissors", title: "Sastrería Personalizada", desc: "Diseños a medida creados desde cero para coincidir con tus medidas exactas y visión personal." },
    { icon: "lucide:ruler", title: "Encaje y Ajustes", desc: "Alteraciones profesionales para asegurar que tu vestido elegido te quede perfectamente." },
    { icon: "lucide:sparkles", title: "Cuidado de Vestimenta", desc: "Servicios premium de limpieza y mantenimiento para preservar tejidos delicados." },
  ];

  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">Nuestros Servicios</h2>
        <p className="section-subtitle">Soluciones integrales para sus necesidades de vestuario formal, desde alquiler hasta restauración.</p>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">
                <iconify-icon icon={s.icon} style={{ fontSize: 24, color: "currentColor" }}></iconify-icon>
              </div>
              <div className="service-title">{s.title}</div>
              <div className="service-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}