import { useEffect, useState } from "react";
import { getArtistas, crearArtista } from "../services/api";
import { Link } from "react-router-dom";

function Artistas() {
  const [artistas, setArtistas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarFormulario, setMostrarForm] = useState(false);
  const [nombre, setNombre] = useState("");
  const [biografia, setBiografia] = useState("");
  const [contacto, setContacto] = useState("");
  const [imagen, setImagen] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("biografia", biografia);
    formData.append("contacto", contacto);
    if (imagen) {
      formData.append("imagen", imagen);
    }

    crearArtista(formData)
      .then((res) => {
        setArtistas([...artistas, res.data]);
        setNombre("");
        setBiografia("");
        setContacto("");
        setImagen(null);
        setMostrarForm(false);
      })
      .catch((error) => {
        setError(error.mensajeUsuario || "No se pudo guardar el artista");
      });
  };

  useEffect(() => {
    getArtistas()
      .then((datos) => {
        setArtistas(datos.data);
        setCargando(false);
      })
      .catch((error) => {
        console.error(error);
        setError(error.mensajeUsuario);
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return (
      <div>
        <h1>Artistas</h1>
        <p>Cargando artistas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>Artistas</h1>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Artistas</h1>
      <div>
        <button
          type="button"
          className="btn-volver"
          onClick={() => setMostrarForm(!mostrarFormulario)}
        >
          {mostrarFormulario ? "Cancelar" : "+ Nuevo artista"}
        </button>

        {mostrarFormulario && (
          <form onSubmit={handleSubmit} className="formulario">
            <h2>Crear artista</h2>

            <label>
              Nombre
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej: Pablo Picasso"
                required
              />
            </label>

            <label>
              Biografía
              <textarea
                rows="3"
                value={biografia}
                onChange={(e) => setBiografia(e.target.value)}
                placeholder="Descripción del artista"
              />
            </label>

            <label>
              Contacto (correo)
              <input
                type="email"
                value={contacto}
                onChange={(e) => setContacto(e.target.value)}
                placeholder="correo@ejemplo.cl"
              />
            </label>

            <label>
              Imagen (opcional)
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImagen(e.target.files[0])}
              />
            </label>

            <button type="submit" className="btn-volver">
              Guardar artista
            </button>
          </form>
        )}

        {artistas.length === 0 ? (
          <p>No hay artistas para mostrar</p>
        ) : (
          <div className="grilla">
            {artistas.map((artista) => (
              <Link
                to={`/artistas/${artista.id}`}
                key={artista.id}
                className="tarjeta"
              >
                {artista.imagen ? (
                  <img
                    src={artista.imagen}
                    alt={artista.nombre}
                    className="tarjeta-imagen"
                  />
                ) : (
                  <div className="sin-imagen">Sin imagen</div>
                )}
                <h3>{artista.nombre}</h3>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Artistas;
