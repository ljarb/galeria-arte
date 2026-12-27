import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getExposiciones } from "../services/api";

function Exposiciones() {
  const [exposiciones, setExposiciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getExposiciones()
      .then((res) => {
        setExposiciones(res.data);
      })
      .catch((e) => {
        setError(e.mensajeUsuario || "No se pudieron cargar las exposiciones");
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando exposiciones...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="detalle">
      <h1>Exposiciones</h1>

      {exposiciones.length === 0 ? (
        <p>Todavía no hay exposiciones registradas</p>
      ) : (
        exposiciones.map((expo) => (
          <article key={expo.id} className="comentario">
            <h2>{expo.titulo || expo.nombre}</h2>

            {(expo.fecha_inicio || expo.fecha_fin) && (
              <p>
                <strong>Fechas:</strong>{" "}
                {expo.fecha_inicio || "Sin fecha de inicio"} —{" "}
                {expo.fecha_fin || "En curso"}
              </p>
            )}

            {expo.descripcion && <p>{expo.descripcion}</p>}

            <h3>Obras en esta exposición</h3>
            {!expo.obras || expo.obras.length === 0 ? (
              <p>Sin obras asignadas todavía</p>
            ) : (
              <ul>
                {expo.obras.map((obra) => (
                  <li key={obra.id ?? obra}>
                    {typeof obra === "object" ? (
                      <Link to={`/obras/${obra.id}`}>{obra.titulo}</Link>
                    ) : (
                      <span>Obra #{obra}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))
      )}
    </section>
  );
}

export default Exposiciones;