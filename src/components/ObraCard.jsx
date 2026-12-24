function ObraCard({ obra }) {
  return (
    <article className="tarjeta">
      {obra.imagen ? (
        <img src={obra.imagen} alt={obra.titulo} />
      ) : (
        <p>Sin imagen</p>
      )}
      <h2>{obra.titulo}</h2>
      <p>{obra.artista?.nombre ?? "Artista desconocido"}</p>
      <p>{obra.categoria?.nombre ?? "Sin categoría"}</p>
    </article>
  );
}

export default ObraCard;
