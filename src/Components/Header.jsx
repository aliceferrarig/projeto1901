import "../CSS/header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header id="header" className="headerstyle">
      <div className="headercontainer">
        <div className="headerlogocontainer">
          <img
            src="/img/pet shop logo.avif"
            alt="Logo do pet shop"
            className="logoheader"
          />
          <span className="logotext">Patinhas & Cia</span>
        </div>

        <nav className="navmenu">
          <Link className="navlink" to="/">Home</Link>
          <Link className="navlink" to="/destaques">Destaques</Link>
          <Link className="navlink" to="/pageprodutos">Produtos</Link>
          <Link className="navlink" to="/avaliacoes">Avaliações</Link>
          <Link className="navlink" to="/historiamissao">História</Link>
          <Link className="navlink" to="/ondeestamos">Onde Estamos</Link>
          <Link className="navlink" to="/faleconosco">Contato</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
