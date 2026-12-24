import Galeria from "./pages/Galeria";
import Artistas from './pages/Artistas';
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Galeria />} />
        <Route path="/artistas" element={<Artistas />} />
      </Routes>
      <Navbar />
    </BrowserRouter>
  );
}

export default App;