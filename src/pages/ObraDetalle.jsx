import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ObraForm from "../components/ObraForm";
import { getArtistas, getCategorias, getObra } from "../services/api";

function ObraDetalle() {
  const { id } = useParams();
  const [obra, setObra] = useState(null);
  const [error, setError] = useState("");
  const [editando, setEditando] = useState(false);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    getObra(id)
      .then((res) => setObra(res.data))
      .catch((e) => setError(e.mensajeUsuario));
  }, [id]);

  useEffect(() => {
    getArtistas()
      .then((res) => setArtistas(res.data))
      .catch(() => setArtistas([]));
    getCategorias()
      .then((res) => setCategorias(res.data))
      .catch(() => setCategorias([]));
  }, []);
  
  const actualizar = () => {
    getObra(id)
      .then((res) => {
        setObra(res.data);
        setEditando(false);
      })
      .catch((e) => setError(e.mensajeUsuario));
  };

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
      <button className="btn-volver" onClick={() => setEditando(!editando)}>
        {editando ? "Cancelar" : "Editar obra"}
      </button>
      {editando && (
        <ObraForm
          obra={obra}
          artistas={artistas}
          categorias={categorias}
          alGuardar={actualizar}
        />
      )}
      <h2>Comentarios</h2>
      {obra.comentarios.length === 0 && <p>Todavía no hay comentarios.</p>}
      {obra.comentarios.map((comentario) => (
        <div key={comentario.id} className="comentario">
          <strong>{comentario.autor}</strong>
          <p>{comentario.texto}</p>
        </div>
      ))}
    </article>
  );
}

export default ObraDetalle;
