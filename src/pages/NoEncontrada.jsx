import {Link} from "react-router-dom";

function NoEncontrada() {
    return (
        <div>
            <h1>Pagina no encontrada</h1>
            <h2 className="error404">ERROR 404</h2>
            <p>La direccion que buscabas no existe</p>
            <Link to="/" className="btn-volver">Volver a la galeria</Link>
        </div>
    );
}

export default NoEncontrada;