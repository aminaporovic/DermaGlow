import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { posalji } from './api';
import Navigacija from './components/Navigacija';
import Pocetna from './pages/Pocetna';
import Prijava from './pages/Prijava';

function App() {
  // prijavljeni korisnik se čita iz pregledača, da ostane i posle osvežavanja stranice
  const [korisnik, setKorisnik] = useState(() => JSON.parse(localStorage.getItem('korisnik')));
  const navigate = useNavigate();

  function prijavi(podaci) {
    localStorage.setItem('token', podaci.token);
    localStorage.setItem('korisnik', JSON.stringify(podaci.korisnik));
    setKorisnik(podaci.korisnik);
    navigate('/');
  }

  async function odjavi() {
    try {
      await posalji('/auth/odjava', 'POST');
    } catch (err) {
      console.log(err.message);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('korisnik');
    setKorisnik(null);
    navigate('/');
  }

  return (
    <>
      <Navigacija korisnik={korisnik} odjavi={odjavi} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Pocetna korisnik={korisnik} />} />
          <Route path="/prijava" element={<Prijava prijavi={prijavi} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
