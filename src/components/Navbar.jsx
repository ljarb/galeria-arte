import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/">Obras</NavLink>
      <NavLink to="/artistas">Artistas</NavLink>
      <NavLink to="/exposiciones">Exposiciones</NavLink>
    </nav>
  );
}

export default Navbar;
