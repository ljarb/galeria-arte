import { useEffect, useState } from "react";
import { getObras } from "../services/api";

function Galeria() {
  const [obras, setObras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getObras()
      .then((res) => setObras(res.data))
      .catch((e) => setError(e.mensajeUsuario))
      .finally(() => setCargando(false));
  }, []);

  return (
    <>
      <h1>Galería de obras</h1>
      {cargando && <p>Cargando obras…</p>}
      {error && <p>{error}</p>}
      {!cargando && !error && obras.length === 0 && (
        <p>No hay obras para mostrar.</p>
      )}
      {obras.map((obra) => (
        <p key={obra.id}>{obra.titulo}</p>
      ))}
    </>
  );
}

export default Galeria;
