import { Link, NavLink } from 'react-router-dom';
import Dugme from './Dugme';
import { uloge } from '../podaci';

// Meni se menja u zavisnosti od toga ko je prijavljen.
function Navigacija({ korisnik, brojUKorpi, odjavi }) {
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
          {korisnik && korisnik.uloga === 'kupac' && (
            <NavLink to="/korpa" className="nav-link">
              Korpa <span className="badge text-bg-primary">{brojUKorpi}</span>
            </NavLink>
          )}
          {korisnik && korisnik.uloga === 'admin' && (
            <NavLink to="/admin" className="nav-link">
              Administracija
            </NavLink>
          )}
        </div>

        {korisnik ? (
          <div className="d-flex align-items-center gap-3">
            <div className="text-end small lh-sm">
              <strong>{korisnik.ime}</strong>
              <div className="text-secondary">{uloge[korisnik.uloga]}</div>
            </div>
            <Dugme tekst="Odjava" boja="outline-secondary" malo klik={odjavi} />
          </div>
        ) : (
          <Link to="/prijava" className="btn btn-primary btn-sm">
            Prijava
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navigacija;
