import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getExposiciones, getObras, crearExposicion } from "../services/api";

function Exposiciones() {
  const [exposiciones, setExposiciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [obrasDisponibles, setObrasDisponibles] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [obrasSeleccionadas, setObrasSeleccionadas] = useState([]);
  const [errorForm, setErrorForm] = useState(null);
  const [errores, setErrores] = useState({});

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

    getObras()
      .then((res) => setObrasDisponibles(res.data))
      .catch(() => setObrasDisponibles([]));
  }, []);

  const toggleObra = (obraId) => {
    setObrasSeleccionadas((prev) =>
      prev.includes(obraId)
        ? prev.filter((id) => id !== obraId)
        : [...prev, obraId],
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorForm(null);
    setErrores({});

    if (!titulo.trim()) {
      setErrorForm("El título es obligatorio");
      return;
    }

    if (!fechaInicio || !fechaFin) {
      setErrorForm("Las fechas de inicio y término son obligatorias");
      return;
    }

    if (fechaFin < fechaInicio) {
      setErrorForm(
        "La fecha de término no puede ser anterior a la fecha de inicio",
      );
      return;
    }

    const nuevaExposicion = {
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      fecha_inicio: fechaInicio,
      fecha_fin: fechaFin,
      obras: obrasSeleccionadas,
    };

    crearExposicion(nuevaExposicion)
      .then((res) => {
        const obras = obrasDisponibles.filter((obra) =>
          obrasSeleccionadas.includes(obra.id),
        );
        setExposiciones((prev) => [...prev, { ...res.data, obras }]);
        setTitulo("");
        setDescripcion("");
        setFechaInicio("");
        setFechaFin("");
        setObrasSeleccionadas([]);
      })
      .catch((error) => {
        setErrorForm(
          error.mensajeUsuario || "No se pudo guardar la exposición",
        );
        setErrores(error.campos);
      });
  };

  if (cargando) return <p>Cargando exposiciones...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="detalle">
      <h1>Exposiciones</h1>

      <form onSubmit={handleSubmit} className="formulario">
        <h2>Nueva exposición</h2>

        <label>
          Título
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Nombre de la exposición"
          />
          {errores.titulo && (
            <span className="error">{errores.titulo}</span>
          )}
        </label>

        <label>
          Descripción
          <textarea
            rows="3"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Describe la exposición..."
          />
          {errores.descripcion && (
            <span className="error">{errores.descripcion}</span>
          )}
        </label>

        <label>
          Fecha de inicio
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
          />
          {errores.fecha_inicio && (
            <span className="error">{errores.fecha_inicio}</span>
          )}
        </label>

        <label>
          Fecha de término
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
          />
          {errores.fecha_fin && (
            <span className="error">{errores.fecha_fin}</span>
          )}
        </label>

        <div>
          <p>
            <strong>Selecciona las obras:</strong>
          </p>
          {obrasDisponibles.length === 0 ? (
            <p>No hay obras disponibles.</p>
          ) : (
            obrasDisponibles.map((obra) => (
              <label
                key={obra.id}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  margin: "30px",
                  cursor: "pointer",
                }}
              >
                <span>{obra.titulo}</span>
                <input
                  type="checkbox"
                  checked={obrasSeleccionadas.includes(obra.id)}
                  onChange={() => toggleObra(obra.id)}
                  style={{ width: "auto", margin: 0 }}
                />
              </label>
            ))
          )}
          {errores.obras && <span className="error">{errores.obras}</span>}
        </div>

        {errorForm && <p className="error">{errorForm}</p>}
        <button type="submit" className="btn-volver">
          Guardar exposición
        </button>
      </form>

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
