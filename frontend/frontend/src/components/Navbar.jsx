import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-logo">LUMIÈRE</Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Inicio</Link>
          <Link to="/collection" className="nav-link">Coleccion</Link>
          <Link to="/services" className="nav-link">Servicios</Link>
          <Link to="/about" className="nav-link">Sobre Nosotros</Link>
        </div>
        <div className="nav-actions">
          <Link to="/booking" className="btn btn-primary">Reservar Cita</Link>
        </div>
      </div>
    </nav>
  );
}