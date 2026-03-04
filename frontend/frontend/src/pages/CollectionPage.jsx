import { useEffect, useState } from "react";
import axios from "axios";
import "./CollectionPage.css";

export default function Collection() {
  const [vestidos, setVestidos] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/vestidos/")
      .then(res => setVestidos(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="collection-container">
      <h2 className="collection-title">Nuestra Colección</h2>

      <div className="collection-grid">
        {vestidos.map((vestido) => (
          <div key={vestido.id} className="dress-card">
            <img
              src={vestido.imagen}
              alt={vestido.nombre}
              className="dress-image"
            />
            <div className="dress-content">
              <h3>{vestido.nombre}</h3>
              <p>${vestido.precio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}