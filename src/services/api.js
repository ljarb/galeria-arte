import axios from 'axios'

const api = axios.create({
  baseURL: 'https://artistas.pythonanywhere.com/api/',
  timeout: 10000,
})

export default api