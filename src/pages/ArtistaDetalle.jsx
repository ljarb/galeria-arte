import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getArtista, getObras } from "../services/api";

function ArtistaDetalle() {
  const { id } = useParams();
  const [artista, setArtista] = useState(null);
  const [obras, setObras] = useState([]);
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
          setCargando(false);
          return;
        }
        setArtista(datos.data);
        return getObras({ artista: id }).then((resObras) => {
          setObras(resObras.data);
          setCargando(false);
        });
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
          <p>
            <strong>Biografía: </strong>
            {artista.biografia || "Sin biografía registrada"}
          </p>
          <p>
            <strong>Contacto:</strong>{" "}
            {artista.contacto || "Sin contacto registrado"}
          </p>
        </div>
        <section className="obras-artista">
          <h2>Obras de {artista.nombre}</h2>
          {obras.length === 0 ? (
            <p>Este artista aún no tiene obras registradas</p>
          ) : (
            <div className="grilla">
              {obras.map((obra) => (
                <Link
                  to={`/obras/${obra.id}`}
                  key={obra.id}
                  className="tarjeta"
                >
                  {obra.imagen ? (
                    <img
                      src={obra.imagen}
                      alt={obra.titulo}
                      className="tarjeta-imagen"
                    />
                  ) : (
                    <div className="sin-imagen">Sin imagen</div>
                  )}
                  <h3>{obra.titulo}</h3>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default ArtistaDetalle;
