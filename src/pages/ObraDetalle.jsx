import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ObraForm from "../components/ObraForm";
import {
  eliminarObra,
  getArtistas,
  getCategorias,
  getObra,
  crearComentario,
  borrarComentario,
} from "../services/api";

function ObraDetalle() {
  const { id } = useParams();
  const navegar = useNavigate();
  const [obra, setObra] = useState(null);
  const [error, setError] = useState("");
  const [editando, setEditando] = useState(false);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [autor, setAutor] = useState(
    () => localStorage.getItem("autorComentario") || "",
  );
  const [texto, setTexto] = useState("");
  const [errorComentario, setErrorComentario] = useState(null);
  const [errores, setErrores] = useState({});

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

  const eliminar = () => {
    if (!window.confirm("¿Eliminar esta obra?")) return;
    eliminarObra(id)
      .then(() => navegar("/"))
      .catch((e) => setError(e.mensajeUsuario));
  };

  if (error) return <p>{error}</p>;
  if (!obra) return <p>Cargando obra…</p>;

  const handleComentarioSubmit = (e) => {
    e.preventDefault();
    setErrorComentario(null);
    setErrores({});

    if (!autor.trim() || !texto.trim()) {
      setErrorComentario("Debes ingresar tu nombre y el comentario");
      return;
    }

    crearComentario({ obra: id, autor: autor.trim(), texto: texto.trim() })
      .then((res) => {
        setObra((prev) => ({
          ...prev,
          comentarios: [...prev.comentarios, res.data],
        }));
        localStorage.setItem("autorComentario", autor.trim());
        setTexto("");
      })
      .catch((error) => {
        setErrorComentario(
          error.mensajeUsuario || "No se pudo guardar el comentario.",
        );
        setErrores(error.campos);
      });
  };

  const handleEliminarComentario = (comentarioId) => {
    if (!window.confirm("¿Seguro que quieres eliminar este comentario?"))
      return;

    borrarComentario(comentarioId)
      .then(() => {
        setObra((prev) => ({
          ...prev,
          comentarios: prev.comentarios.filter((c) => c.id !== comentarioId),
        }));
      })
      .catch((error) => {
        setErrorComentario(
          error.mensajeUsuario || "No se pudo eliminar el comentario",
        );
      });
  };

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
      <button className="btn-volver margen" onClick={eliminar}>
        Eliminar obra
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
      {obra.comentarios.length === 0 && <p>Todavía no hay comentarios</p>}
      {obra.comentarios.map((comentario) => (
        <div key={comentario.id} className="comentario">
          <strong>{comentario.autor}</strong>
          <p>{comentario.texto}</p>
          <button
            type="button"
            className="btn-volver"
            onClick={() => handleEliminarComentario(comentario.id)}
          >
            Eliminar
          </button>
        </div>
      ))}

      <form onSubmit={handleComentarioSubmit} className="formulario" noValidate>
        <h3>Agregar comentario</h3>

        <label>
          Nombre
          <input
            type="text"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            placeholder="Tu nombre"
          />
          {errores.autor && <span className="error">{errores.autor}</span>}
        </label>

        <label>
          Comentario
          <textarea
            rows="3"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribe tu comentario sobre esta obra..."
          />
          {errores.texto && <span className="error">{errores.texto}</span>}
        </label>

        {errorComentario && <p className="error">{errorComentario}</p>}
        <button type="submit" className="btn-volver">
          Publicar comentario
        </button>
      </form>
    </article>
  );
}

export default ObraDetalle;
