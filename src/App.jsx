import Galeria from "./pages/Galeria";
import Artistas from "./pages/Artistas";
import Navbar from "./components/Navbar";
import NoEncontrada from "./pages/NoEncontrada";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ObraDetalle from "./pages/ObraDetalle";
import ArtistaDetalle from "./pages/ArtistaDetalle";
import Exposiciones from "./pages/Exposiciones";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/obras/:id" element={<ObraDetalle />} />
        <Route path="/" element={<Galeria />} />
        <Route path="/artistas" element={<Artistas />} />
        <Route path="*" element={<NoEncontrada />} />
        <Route path="/artistas/:id" element={<ArtistaDetalle />} />
        <Route path="/exposiciones" element={<Exposiciones />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
