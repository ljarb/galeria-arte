import {Link} from "react-router-dom";

function NoEncontrada() {
    return (
        <div>
            <h1>Página no encontrada</h1>
            <h2 className="error404">ERROR 404</h2>
            <p>La dirección que buscabas no existe</p>
            <Link to="/" className="btn-volver">Volver a la galería</Link>
        </div>
    );
}

export default NoEncontrada;