import { useEffect, useState } from "react";
import { getArtistas } from "../services/api";

function Artistas() {
  const [artistas, setArtistas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getArtistas()
      .then((datos) => {
        setArtistas(datos.data);
        setCargando(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Error al cargar los artistas");
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return (
      <div>
        <h1>Artistas</h1>
        <p>Cargando artistas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>Artistas</h1>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Artistas</h1>
      {artistas.length === 0 ? (
        <p>No hay artistas para mostrar.</p>
      ) : (
        <ul className="lista-artistas">
          {artistas.map((artista) => (
            <li key={artista.id} className="artista-card">
              {artista.nombre}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Artistas;
