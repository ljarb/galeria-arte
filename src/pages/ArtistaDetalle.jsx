import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  getArtista,
  getObras,
  editarArtista,
  borrarArtista,
} from "../services/api";

function ArtistaDetalle() {
  const { id } = useParams();
  const [artista, setArtista] = useState(null);
  const [obras, setObras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [noExiste, setNoExiste] = useState(false);
  const [error, setError] = useState(null);

  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState("");
  const [biografia, setBiografia] = useState("");
  const [contacto, setContacto] = useState("");
  const [imagen, setImagen] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getArtista(id)
      .then((datos) => {
        if (!datos.data) {
          setNoExiste(true);
          setCargando(false);
          return;
        }
        setArtista(datos.data);
        return getObras({ artista: id }).then((resObras) => {
          setObras(resObras.data);
          setCargando(false);
        });
      })
      .catch((error) => {
        if (error.response?.status === 404) {
          setNoExiste(true);
        } else {
          setError(error.mensajeUsuario);
        }
        setCargando(false);
      });
  }, [id]);

  if (cargando) {
    return (
      <div className="detalle-contenedor">
        <p>Cargando artista...</p>
      </div>
    );
  }

  const abrirEdicion = () => {
    setNombre(artista.nombre || "");
    setBiografia(artista.biografia || "");
    setContacto(artista.contacto || "");
    setImagen(null);
    setEditando(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nombre", nombre.trim());
    formData.append("biografia", biografia);
    formData.append("contacto", contacto.trim());
    if (imagen) {
      formData.append("imagen", imagen);
    }

    editarArtista(id, formData)
      .then((res) => {
        setArtista(res.data);
        setImagen(null);
        setEditando(false);
      })
      .catch((error) => {
        setError(error.mensajeUsuario || "No se pudo actualizar el artista");
      });
  };

  const handleEliminar = () => {
    const cantidad = obras.length;
    const mensaje =
      cantidad > 0
        ? `¿Seguro que quieres eliminar a "${artista.nombre}"? También se borrarán sus ${cantidad} obra(s).`
        : `¿Seguro que quieres eliminar a "${artista.nombre}"?`;

    if (!window.confirm(mensaje)) return;

    borrarArtista(id)
      .then(() => {
        navigate("/artistas");
      })
      .catch((error) => {
        setError(error.mensajeUsuario || "No se pudo eliminar el artista");
      });
  };

  if (noExiste) {
    return (
      <div className="detalle-info">
        <h1>Artista no encontrado</h1>
        <Link to="/artistas" className="btn-volver">
          Volver a Artistas
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="detalle-contenedor">
        <p>{error}</p>
        <Link to="/artistas" className="btn-volver">
          Volver a Artistas
        </Link>
      </div>
    );
  }

  return (
    <div className="detalle-contenedor">
      <Link to="/artistas" className="btn-volver">
        ← Volver a Artistas
      </Link>

      <button
        type="button"
        className="btn-volver margen"
        onClick={() => (editando ? setEditando(false) : abrirEdicion())}
      >
        {editando ? "Cancelar" : "Editar"}
      </button>

      <button
          type="button"
          className="btn-volver"
          onClick={handleEliminar}
        >
          Eliminar
        </button>

      {editando && (
        <form onSubmit={handleSubmit} className="formulario" noValidate>
          <h2>Editar artista</h2>

          <label>
            Nombre
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </label>

          <label>
            Biografía
            <textarea
              rows="3"
              value={biografia}
              onChange={(e) => setBiografia(e.target.value)}
            />
          </label>

          <label>
            Contacto (correo)
            <input
              type="email"
              value={contacto}
              onChange={(e) => setContacto(e.target.value)}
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
            Guardar cambios
          </button>
        </form>
      )}

      <div className="detalle-artista">
        {artista.imagen ? (
          <img
            src={artista.imagen}
            alt={artista.nombre}
            className="detalle-imagen"
          />
        ) : (
          <div className="sin-imagen detalle-imagen">Sin imagen</div>
        )}

        <div className="detalle-info">
          <h1>{artista.nombre}</h1>
          <p>
            <strong>Biografía: </strong>
            {artista.biografia || "Sin biografía registrada"}
          </p>
          <p>
            <strong>Contacto: </strong>
            {artista.contacto || "Sin contacto registrado"}
          </p>
        </div>
        <section className="obras-artista">
          <h2>Obras de {artista.nombre}</h2>
          {obras.length === 0 ? (
            <p>Este artista aún no tiene obras registradas</p>
          ) : (
            <div className="grilla">
              {obras.map((obra) => (
                <Link
                  to={`/obras/${obra.id}`}
                  key={obra.id}
                  className="tarjeta"
                >
                  {obra.imagen ? (
                    <img
                      src={obra.imagen}
                      alt={obra.titulo}
                      className="tarjeta-imagen"
                    />
                  ) : (
                    <div className="sin-imagen">Sin imagen</div>
                  )}
                  <h3>{obra.titulo}</h3>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default ArtistaDetalle;
