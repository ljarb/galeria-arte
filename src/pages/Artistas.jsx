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
  const [erroresForm, setErroresForm] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const errores = {};

    if (!nombre.trim()) errores.nombre = "El nombre es obligatorio";
    if (contacto.trim() && !/\S+@\S+\.\S+/.test(contacto)) {
      errores.contacto = "Correo inválido";
    }

    if (Object.keys(errores).length > 0) {
      setErroresForm(errores);
      return;
    }

    setErroresForm({});

    const formData = new FormData();
    formData.append("nombre", nombre.trim());
    formData.append("biografia", biografia);
    formData.append("contacto", contacto.trim());
    if (imagen) formData.append("imagen", imagen);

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
        if (error.response?.status === 400) {
          setErroresForm(error.response.data);
        } else {
          setErroresForm({
            general: error.mensajeUsuario || "No se pudo guardar",
          });
        }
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
          <form onSubmit={handleSubmit} className="formulario" noValidate>
            <h2>Crear artista</h2>

            <label>
              Nombre
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej: Pablo Picasso"
              />
              {erroresForm.nombre && (
                <span className="error">{erroresForm.nombre}</span>
              )}
            </label>

            <label>
              Biografía
              <textarea
                rows="3"
                value={biografia}
                onChange={(e) => setBiografia(e.target.value)}
                placeholder="Descripción del artista"
              />
              {erroresForm.biografia && (
                <span className="error">{erroresForm.biografia}</span>
              )}
            </label>

            <label>
              Contacto (correo)
              <input
                type="email"
                value={contacto}
                onChange={(e) => setContacto(e.target.value)}
                placeholder="correo@ejemplo.cl"
              />
              {erroresForm.contacto && (
                <span className="error">{erroresForm.contacto}</span>
              )}
            </label>

            <label>
              Imagen (opcional)
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImagen(e.target.files[0])}
              />
              {erroresForm.imagen && (
                <span className="error">{erroresForm.imagen}</span>
              )}
            </label>

            {erroresForm.general && (
              <p className="error">{erroresForm.general}</p>
            )}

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
