import { useEffect, useState } from "react";
import "../styles/collection.css";

export default function Collection() {
  const [vestidos, setVestidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/vestidos/")
      .then(res => res.json())
      .then(data => { setVestidos(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Cargando colección...</p>;

  return (
    <section className="collection-section">
      <div className="container">
        <h2 className="section-title">Colección destacada</h2>
        <p className="section-subtitle">Descubre nuestros estilos más populares de esta temporada.</p>
        <div className="collection-grid">
          {vestidos.map(v => (
            <div className="dress-card" key={v.id}>
              <img src={v.imagen} alt={v.nombre} className="dress-image"/>
              <div className="dress-info">
                <div className="dress-name">{v.nombre}</div>
                <p className="dress-desc">{v.descripcion}</p>
                <p className="dress-price">S/. {v.precio}</p>
                <p className="dress-status">Estado: {v.estado}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}