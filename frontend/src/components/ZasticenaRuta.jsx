import { Navigate } from 'react-router-dom';

// Stranicu vidi samo prijavljen korisnik sa zadatom ulogom.
// Neprijavljen korisnik se šalje na prijavu, a korisnik sa drugom ulogom na početnu stranicu.
function ZasticenaRuta({ korisnik, uloga, children }) {
  if (!korisnik) {
    return <Navigate to="/prijava" />;
  }

  if (korisnik.uloga !== uloga) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ZasticenaRuta;
