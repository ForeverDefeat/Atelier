import React, { useState } from "react";
import "../styles/status.css";

export default function Status() {
  const [dni, setDni] = useState("");

  const handleCheck = () => alert(`Consultar estado para DNI: ${dni}`);

  return (
    <section className="status-section">
      <div className="container">
        <div className="status-container">
          <h2 className="status-title">Estado de alquiler actual</h2>
          <p className="status-desc">¿Ya tienes una reserva? Ingresa tu DNI para consultar las fechas de entrega y devolución.</p>
          <div className="status-form">
            <input
              type="text"
              className="status-input"
              placeholder="Ingrese su DNI"
              value={dni}
              onChange={e => setDni(e.target.value)}
            />
            <button className="status-btn" onClick={handleCheck}>Consultar Estado</button>
          </div>
        </div>
      </div>
    </section>
  );
}