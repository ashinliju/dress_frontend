import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const token = sessionStorage.getItem("userToken");

  function logout() {
    sessionStorage.removeItem("userData");
    sessionStorage.removeItem("userToken");
    setOpen(false);
    navigate("/login");
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">B</span>
          <span><strong>Boutigue</strong><small>Fashion studio</small></span>
        </Link>
        <button type="button" className="menu-toggle" aria-expanded={open}
          aria-controls="store-navigation" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="store-navigation" aria-label="Store navigation" className={`store-nav ${open ? "is-open" : ""}`}>
          <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/collection" onClick={() => setOpen(false)}>Collections</NavLink>
          {token ? (
            <button type="button" className="nav-action" onClick={logout}>Logout</button>
          ) : (
            <Link className="nav-action" to="/login" onClick={() => setOpen(false)}>Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
