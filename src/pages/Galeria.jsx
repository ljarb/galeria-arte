import { useEffect, useState } from "react";
import ObraCard from "../components/ObraCard";
import { getArtistas, getCategorias, getObras } from "../services/api";
import ObraForm from "../components/ObraForm";
import CategoriaForm from "../components/CategoriaForm";

function Galeria() {
  const [obras, setObras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [artistas, setArtistas] = useState([]);
  const [artista, setArtista] = useState("");
  const [categorias, setCategorias] = useState([]);
  const [categoria, setCategoria] = useState("");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    getObras({ artista, categoria })
      .then((res) => setObras(res.data))
      .catch((e) => setError(e.mensajeUsuario))
      .finally(() => setCargando(false));
  }, [artista, categoria]);

  useEffect(() => {
    getArtistas()
      .then((res) => setArtistas(res.data))
      .catch(() => setArtistas([]));
    getCategorias()
      .then((res) => setCategorias(res.data))
      .catch(() => setCategorias([]));
  }, []);

  const avisar = (texto) => {
    setAviso(texto);
    setTimeout(() => setAviso(""), 4000);
  };

  const recargar = () => {
    avisar("Obra guardada");
    getObras({ artista, categoria })
      .then((res) => setObras(res.data))
      .catch((e) => setError(e.mensajeUsuario));
  };

  return (
    <>
      <h1>Galería de obras</h1>
      <div className="paneles">
        <details name="panel">
          <summary className="btn-volver">+ Nueva obra</summary>
          <ObraForm
            artistas={artistas}
            categorias={categorias}
            alGuardar={recargar}
          />
        </details>
        <details name="panel">
          <summary className="btn-volver">+ Nueva categoría</summary>
          <CategoriaForm
            alGuardar={(nueva) => {
              setCategorias([...categorias, nueva]);
              avisar("Categoría guardada");
            }}
          />
        </details>
      </div>
      {aviso && <p className="aviso">{aviso}</p>}
      <div className="filtros">
        <select
          aria-label="Filtrar por artista"
          value={artista}
          onChange={(e) => {
            setArtista(e.target.value);
            setCargando(true);
            setError("");
          }}
        >
          <option value="">Todos los artistas</option>
          {artistas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nombre}
            </option>
          ))}
        </select>
        <select
          aria-label="Filtrar por categoría"
          value={categoria}
          onChange={(e) => {
            setCategoria(e.target.value);
            setCargando(true);
            setError("");
          }}
        >
          <option value="">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>
      {cargando && <p>Cargando obras…</p>}
      {error && <p>{error}</p>}
      {!cargando && !error && obras.length === 0 && (
        <p>No hay obras para mostrar.</p>
      )}
      <div className="grilla">
        {obras.map((obra) => (
          <ObraCard key={obra.id} obra={obra} />
        ))}
      </div>
    </>
  );
}

export default Galeria;
