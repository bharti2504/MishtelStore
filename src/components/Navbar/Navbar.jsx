import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">MishtelStore</div>

     
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <div className={`bar ${menuOpen ? "open" : ""}`}></div>
        <div className={`bar ${menuOpen ? "open" : ""}`}></div>
        <div className={`bar ${menuOpen ? "open" : ""}`}></div>
      </div>

     
      <div className={`side-menu ${menuOpen ? "active" : ""}`}>
        <ul className="slide-bar">
          <div className="search-one">
            <input placeholder="Search products..." />
          </div>

       
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
          <li>
            <Link to="/categories" onClick={() => setMenuOpen(false)}>Categories</Link>
          </li>
          <li>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </li>
        </ul>
      </div>

      
      <div className={`nav-menu ${menuOpen ? "active" : ""}`}>
        <div className="search">
          <input placeholder="Search products..." />
        </div>

        <ul className="nav-links">
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
          <li>
            <Link to="/categories" onClick={() => setMenuOpen(false)}>Categories</Link>
          </li>
        </ul>

        <Link to="/contact">
          <button className="nav-btn">Contact Us</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;