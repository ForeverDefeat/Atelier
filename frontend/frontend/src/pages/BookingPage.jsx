import { useState } from "react";
import axios from "axios";
import "./BookingPage.css";

export default function BookingPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    dni: "",
    telefono: "",
    vestido_id: "",
    fecha: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8000/api/alquileres/", formData);
      alert("Reserva registrada correctamente");
    } catch (error) {
      console.error(error);
      alert("Error al registrar la reserva");
    }
  };

  return (
    <div className="booking-container">
      <div className="booking-card">
        <h2 className="booking-title">Reservar Cita</h2>

        <form>
          <div className="booking-group">
            <label>Nombre</label>
            <input type="text" />
          </div>

          <div className="booking-group">
            <label>Fecha</label>
            <input type="date" />
          </div>

          <div className="booking-group">
            <label>Hora</label>
            <input type="time" />
          </div>

          <button className="booking-button">
            Reservar
          </button>
        </form>
      </div>
    </div>
  );
}