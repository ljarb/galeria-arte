import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getObra } from "../services/api";

function ObraDetalle() {
  const { id } = useParams();
  const [obra, setObra] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getObra(id)
      .then((res) => setObra(res.data))
      .catch((e) => setError(e.mensajeUsuario));
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!obra) return <p>Cargando obra…</p>;

  return (
    <article className="detalle">
      <h1>{obra.titulo}</h1>
      {obra.imagen ? (
        <img src={obra.imagen} alt={obra.titulo} />
      ) : (
        <p>Sin imagen</p>
      )}
      <p>{obra.descripcion || "Sin descripción"}</p>
      <p>Artista: {obra.artista?.nombre ?? "Artista desconocido"}</p>
      <p>Categoría: {obra.categoria?.nombre ?? "Sin categoría"}</p>
    </article>
  );
}

export default ObraDetalle;
