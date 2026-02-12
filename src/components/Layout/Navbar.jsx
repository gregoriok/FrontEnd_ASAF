import { NavLink, Link } from "react-router-dom";
import logo from "/image.png";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="brand">
          <img src={logo} alt="Escudo ASAF" className="brand-logo" />
          <div className="brand-text">
            <span className="brand-name">ASAF Futsal</span>
            <span className="brand-sub">Orgulho da cidade</span>
          </div>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/elenco">Elenco</NavLink>
          <NavLink to="/proximos-jogos">Próximos Jogos</NavLink>
          <NavLink to="/historia">História</NavLink>
          <NavLink to="/transparencia">Transparência</NavLink>
          <NavLink to="/torcedor">Torcedor</NavLink>
          <NavLink to="/loja">Loja</NavLink>
        </nav>
        <Link to="/proximos-jogos" className="nav-cta">
          Próximo Jogo
        </Link>
      </div>
    </header>
  );
}

export default Navbar;

