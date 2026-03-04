import React from "react";
import "../styles/about.css";

export default function About() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="about-grid">
          <img
            src="https://nola.com.co/cdn/shop/files/n-289_03c0aae9-9eb7-4df8-9225-2860448a1c2f.jpg?v=1704240547&width=1500"
            alt="Seamstress working"
            className="about-image"
          />
          <div className="about-text">
            <h2>Creando confianza a través de la elegancia</h2>
            <p>Con más de 15 años de experiencia en sastrería de alta costura, creemos que 
              cada mujer merece sentirse excepcional en su día especial.</p>
            <p>Nos enorgullecemos de nuestra atención personalizada, garantizando 
              que cada ajuste sea perfecto y que cada tela cumpla con los más 
              altos estándares de calidad y comodidad.</p>
            <div className="about-features">
              <div className="about-feature">
                <iconify-icon icon="lucide:star" style={{ fontSize: 24, color: "var(--primary)" }}></iconify-icon>
                <span>Diseños Exclusivos</span>
              </div>
              <div className="about-feature">
                <iconify-icon icon="lucide:heart" style={{ fontSize: 24, color: "var(--primary)" }}></iconify-icon>
                <span>Cuidado Personalizado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}