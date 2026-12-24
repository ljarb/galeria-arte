import { useState } from "react";

function ObraForm({ artistas, categorias }) {
  const [datos, setDatos] = useState({
    titulo: "",
    descripcion: "",
    artista: "",
    categoria: "",
  });

  const cambiar = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  return (
    <form className="formulario">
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
    </form>
  );
}

export default ObraForm;
