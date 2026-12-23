import Galeria from "./pages/Galeria";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Galeria />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;