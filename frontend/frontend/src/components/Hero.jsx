import React from "react";
import "../styles/hero.css";

export default function Hero() {
  return (
    <header className="hero">
      <img
        className="hero-bg"
        src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=2800&auto=format&fit=crop"
        alt="Elegant formal dress"
      />
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Vestidos elegantes para tus momentos más especiales</h1>
        <p>Diseño, confección y alquiler de vestidos exclusivos para eventos inolvidables.</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" style={{ background: "white", color: "var(--primary)" }}>Ver Colección</button>
          <button className="btn btn-outline-light" style={{ border: "1px solid white", color: "white" }}>Ver Estado de Alquiler</button>
        </div>
      </div>
    </header>
  );
}