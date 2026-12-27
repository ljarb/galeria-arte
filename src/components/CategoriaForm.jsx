import { useState } from "react";
import { crearCategoria } from "../services/api";

function CategoriaForm({ alGuardar }) {
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [errores, setErrores] = useState({});

  const guardar = (e) => {
    e.preventDefault();
    setMensaje("");
    setErrores({});
    if (!nombre.trim()) {
      setErrores({ nombre: "Escribe un nombre." });
      return;
    }

    crearCategoria({ nombre })
      .then((res) => {
        e.target.closest("details").open = false;
        setNombre("");
        alGuardar(res.data);
      })
      .catch((error) => {
        setMensaje(error.mensajeUsuario);
        setErrores(error.campos);
      });
  };

  return (
    <form className="formulario" onSubmit={guardar}>
      <h2>Nueva categoría</h2>
      <label>
        Nombre
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
        {errores.nombre && <span className="error">{errores.nombre}</span>}
      </label>
      <button className="btn-volver">Guardar categoría</button>
      {mensaje && <p>{mensaje}</p>}
    </form>
  );
}

export default CategoriaForm;
