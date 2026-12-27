import { useState } from "react";
import { crearObra, editarObra } from "../services/api";

const vacia = { titulo: "", descripcion: "", artista: "", categoria: "" };

function ObraForm({ obra, artistas, categorias, alGuardar }) {
  const [datos, setDatos] = useState(
    obra
      ? {
          titulo: obra.titulo,
          descripcion: obra.descripcion ?? "",
          artista: obra.artista?.id ?? "",
          categoria: obra.categoria?.id ?? "",
        }
      : vacia,
  );
  const [mensaje, setMensaje] = useState("");
  const [errores, setErrores] = useState({});
  const [imagen, setImagen] = useState(null);
  const [guardando, setGuardando] = useState(false);

  const cambiar = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const guardar = (e) => {
    e.preventDefault();
    const faltan = {};
    if (!datos.titulo.trim()) faltan.titulo = "Escribe un título.";
    if (!datos.artista) faltan.artista = "Elige un artista.";
    setErrores(faltan);

    if (Object.keys(faltan).length > 0) {
      setMensaje("Revisa los campos marcados.");
      return;
    }

    const formulario = new FormData();
    formulario.append("titulo", datos.titulo);
    formulario.append("descripcion", datos.descripcion);
    formulario.append("artista", datos.artista);
    formulario.append("categoria", datos.categoria);
    if (imagen) formulario.append("imagen", imagen);

    setGuardando(true);
    const peticion = obra
      ? editarObra(obra.id, formulario)
      : crearObra(formulario);
    peticion
      .then(() => {
        setMensaje("");
        if (!obra) {
          setDatos(vacia);
          setImagen(null);
          e.target.reset();
          e.target.closest("details").open = false;
        }
        alGuardar();
      })
      .catch((error) => {
        setMensaje(error.mensajeUsuario);
        setErrores(error.campos);
      })
      .finally(() => setGuardando(false));
  };

  return (
    <form className="formulario" onSubmit={guardar}>
      <h2>{obra ? "Editar obra" : "Nueva obra"}</h2>
      <label>
        Título
        <input name="titulo" value={datos.titulo} onChange={cambiar} />
        {errores.titulo && <span className="error">{errores.titulo}</span>}
      </label>
      <label>
        Descripción
        <textarea
          name="descripcion"
          value={datos.descripcion}
          onChange={cambiar}
        />
        {errores.descripcion && (
          <span className="error">{errores.descripcion}</span>
        )}
      </label>
      <label>
        Artista
        <select name="artista" value={datos.artista} onChange={cambiar}>
          <option value="">Elige un artista</option>
          {artistas.map((artista) => (
            <option key={artista.id} value={artista.id}>
              {artista.nombre}
            </option>
          ))}
        </select>
        {errores.artista && <span className="error">{errores.artista}</span>}
      </label>
      <label>
        Categoría
        <select name="categoria" value={datos.categoria} onChange={cambiar}>
          <option value="">Sin categoría</option>
          {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nombre}
            </option>
          ))}
        </select>
        {errores.categoria && (
          <span className="error">{errores.categoria}</span>
        )}
      </label>
      <label>
        Imagen (opcional)
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImagen(e.target.files[0])}
        />
        {errores.imagen && <span className="error">{errores.imagen}</span>}
      </label>
      <button className="btn-volver" disabled={guardando}>
        {guardando ? "Guardando…" : "Guardar obra"}
      </button>
      {mensaje && <p>{mensaje}</p>}
    </form>
  );
}

export default ObraForm;
