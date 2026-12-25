import { useState } from "react";
import { crearObra } from "../services/api";

const vacia = { titulo: "", descripcion: "", artista: "", categoria: "" };

function ObraForm({ artistas, categorias, alGuardar }) {
  const [datos, setDatos] = useState(vacia);
  const [mensaje, setMensaje] = useState("");

  const cambiar = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const guardar = (e) => {
    e.preventDefault();
    crearObra(datos)
      .then(() => {
        setMensaje("Obra guardada.");
        setDatos(vacia);
        alGuardar();
      })
      .catch((error) => setMensaje(error.mensajeUsuario));
  };

  return (
    <form className="formulario" onSubmit={guardar}>
      <h2>Nueva obra</h2>
      <label>
        Título
        <input name="titulo" value={datos.titulo} onChange={cambiar} />
      </label>
      <label>
        Descripción
        <textarea
          name="descripcion"
          value={datos.descripcion}
          onChange={cambiar}
        />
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
      </label>
      <button className="btn-volver">Guardar obra</button>
      {mensaje && <p>{mensaje}</p>}
    </form>
  );
}

export default ObraForm;
