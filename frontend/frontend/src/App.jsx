import { useEffect, useState } from "react";

function App() {
  const [vestidos, setVestidos] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/vestidos/")
      .then(response => response.json())
      .then(data => setVestidos(data))
      .catch(error => console.error("Error:", error));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Catálogo de Vestidos</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {vestidos.map(vestido => (
          <div key={vestido.id} style={{ width: "250px" }}>
            <img
              src={vestido.imagen}
              alt={vestido.nombre}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h3>{vestido.nombre}</h3>
            <p>{vestido.descripcion}</p>
            <strong>S/ {vestido.precio}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
