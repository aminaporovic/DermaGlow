import { Link, NavLink } from 'react-router-dom';

function Navigacija() {
  return (
    <nav className="navbar navbar-expand bg-white border-bottom">
      <div className="container flex-wrap">
        <Link to="/" className="navbar-brand fw-bold">
          Derma<span className="text-primary">Glow</span>
        </Link>

        <div className="navbar-nav me-auto">
          <NavLink to="/" end className="nav-link">
            Početna
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navigacija;
