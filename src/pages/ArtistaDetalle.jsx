import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getArtista } from "../services/api";

function ArtistaDetalle() {
  const { id } = useParams();
  const [artista, setArtista] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [noExiste, setNoExiste] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setCargando(true);
    setNoExiste(false);
    setError(null);

    getArtista(id)
      .then((datos) => {
        if (!datos.data) {
          setNoExiste(true);
        } else {
          setArtista(datos.data);
        }
        setCargando(false);
      })
      .catch((error) => {
        if (error.response?.status === 404) {
          setNoExiste(true);
        } else {
          console.error(err);
          setError("Error al cargar los datos del artista");
        }
        setCargando(false);
      });
  }, [id]);

  if (cargando) {
    return (
      <div className="detalle-contenedor">
        <p>Cargando artista...</p>
      </div>
    );
  }

  if (noExiste) {
    return (
      <div className="detalle-info">
        <h1>{artista.nombre}</h1>
        {artista.biografia && <p>{artista.biografia}</p>}
        {artista.contacto && (
          <p>
            <strong>Contacto:</strong> {artista.contacto}
          </p>
        )}
      </div>
    );
  }

  if (error) {
    return (
      <div className="detalle-contenedor">
        <p>{error}</p>
        <Link to="/artistas" className="btn-volver">
          Volver a Artistas
        </Link>
      </div>
    );
  }

  return (
    <div className="detalle-contenedor">
      <Link to="/artistas" className="btn-volver">
        ← Volver a Artistas
      </Link>

      <div className="detalle-artista">
        {artista.imagen ? (
          <img
            src={artista.imagen}
            alt={artista.nombre}
            className="detalle-imagen"
          />
        ) : (
          <div className="sin-imagen detalle-imagen">Sin imagen</div>
        )}

        <div className="detalle-info">
          <h1>{artista.nombre}</h1>
          {artista.nacionalidad && (
            <p>
              <strong>Nacionalidad:</strong> {artista.nacionalidad}
            </p>
          )}
          {artista.biografia && <p>{artista.biografia}</p>}
        </div>
      </div>
    </div>
  );
}

export default ArtistaDetalle;
