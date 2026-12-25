import { useEffect, useState } from "react";
import { getArtistas } from "../services/api";
import { Link } from "react-router-dom";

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
        <p>No hay artistas para mostrar</p>
      ) : (
        <div className="grilla">
          {artistas.map((artista) => (
            <Link
              to={`/artistas/${artista.id}`}
              key={artista.id}
              className="tarjeta"
            >
              {artista.imagen ? (
                <img
                  src={artista.imagen}
                  alt={artista.nombre}
                  className="tarjeta-imagen"
                />
              ) : (
                <div className="sin-imagen">Sin imagen</div>
              )}
              <h3>{artista.nombre}</h3>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Artistas;
