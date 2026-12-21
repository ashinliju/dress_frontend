import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Nav() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("userToken");
  function logout() {
    sessionStorage.removeItem("userData");
    sessionStorage.removeItem("userToken");
    navigate("/login");
  }
  return (
    <header className="admin-header">
      <div className="admin-header-inner">
        <Link to="/admindashboard" className="brand admin-brand">
          <span className="brand-mark" aria-hidden="true">B</span>
          <span><strong>Boutigue</strong><small>Administration</small></span>
        </Link>
        <nav aria-label="Admin navigation" className="admin-nav">
          <NavLink to="/admindashboard">Dashboard</NavLink>
          <NavLink to="/admindadd">Add collection</NavLink>
          <Link to="/collection">Store collection</Link>
          {token && <button type="button" onClick={logout}>Logout</button>}
        </nav>
      </div>
    </header>
  );
}
