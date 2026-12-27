import axios from "axios";

const api = axios.create({
  baseURL: "https://artistas.pythonanywhere.com/api/",
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    let mensaje = "Ocurrió un error inesperado.";

    if (status === 400) mensaje = "Revisa los datos del formulario.";
    else if (status === 404) mensaje = "No encontramos lo que buscas.";
    else if (status >= 500)
      mensaje = "El servidor no está disponible. Intenta más tarde.";
    else if (error.code === "ECONNABORTED")
      mensaje = "La petición demoró demasiado.";
    else if (!error.response) mensaje = "No hay conexión con el servidor.";

    error.mensajeUsuario = mensaje;
    error.campos = status === 400 ? error.response.data : {};
    return Promise.reject(error);
  },
);

export const getObras = (filtros) => api.get("obras/", { params: filtros });
export const getObra = (id) => api.get(`obras/${id}/`);
export const crearObra = (datos) => api.post("obras/", datos);
export const editarObra = (id, datos) => api.patch(`obras/${id}/`, datos);
export const eliminarObra = (id) => api.delete(`obras/${id}/`);
export const getArtistas = () => api.get("artistas/");
export const getArtista = (id) => api.get(`artistas/${id}/`);
export const getCategorias = () => api.get("categorias/");
export const crearCategoria = (datos) => api.post("categorias/", datos);
export const crearArtista = (datos) => api.post("artistas/", datos);
export const editarArtista = (id, data) => api.patch(`/artistas/${id}/`, data);
export const borrarArtista = (id) => api.delete(`/artistas/${id}/`);
export const crearComentario = (data) => api.post("/comentarios/", data);
export const borrarComentario = (id) => api.delete(`/comentarios/${id}/`);
export const getExposiciones = () => api.get("/exposiciones/");
export const crearExposicion = (datos) => api.post("/exposiciones/", datos);

export default api;
