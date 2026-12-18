import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { posalji } from './api';
import Navigacija from './components/Navigacija';
import ZasticenaRuta from './components/ZasticenaRuta';
import Pocetna from './pages/Pocetna';
import Prijava from './pages/Prijava';
import Korpa from './pages/Korpa';
import Administracija from './pages/Administracija';

function App() {
  // prijavljeni korisnik i korpa se čitaju iz pregledača, da ostanu i posle osvežavanja stranice
  const [korisnik, setKorisnik] = useState(() => JSON.parse(localStorage.getItem('korisnik')));
  const [korpa, setKorpa] = useState(() => JSON.parse(localStorage.getItem('korpa')) || []);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('korpa', JSON.stringify(korpa));
  }, [korpa]);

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
    setKorpa([]);
    navigate('/');
  }

  // Ako je proizvod već u korpi, povećava mu se količina. Inače se dodaje kao nova stavka.
  function dodajUKorpu(proizvod) {
    const novaStavka = {
      id: proizvod.id,
      naziv: proizvod.naziv,
      cena: proizvod.cena,
      kolicina: 1
    };

    setKorpa((stara) => {
      const vecUKorpi = stara.some((stavka) => stavka.id === proizvod.id);

      if (vecUKorpi) {
        return stara.map((stavka) =>
          stavka.id === proizvod.id ? { ...stavka, kolicina: stavka.kolicina + 1 } : stavka
        );
      }

      return [...stara, novaStavka];
    });
  }

  // Stavka sa količinom nula se izbacuje iz korpe.
  function promeniKolicinu(id, kolicina) {
    if (kolicina < 1) {
      setKorpa(korpa.filter((stavka) => stavka.id !== id));
    } else {
      setKorpa(korpa.map((stavka) => (stavka.id === id ? { ...stavka, kolicina } : stavka)));
    }
  }

  function isprazniKorpu() {
    setKorpa([]);
  }

  const brojUKorpi = korpa.reduce((zbir, stavka) => zbir + stavka.kolicina, 0);

  return (
    <>
      <Navigacija korisnik={korisnik} brojUKorpi={brojUKorpi} odjavi={odjavi} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Pocetna korisnik={korisnik} dodajUKorpu={dodajUKorpu} />} />
          <Route path="/prijava" element={<Prijava prijavi={prijavi} />} />
          <Route
            path="/korpa"
            element={
              <ZasticenaRuta korisnik={korisnik} uloga="kupac">
                <Korpa korpa={korpa} promeniKolicinu={promeniKolicinu} isprazniKorpu={isprazniKorpu} />
              </ZasticenaRuta>
            }
          />
          <Route
            path="/admin"
            element={
              <ZasticenaRuta korisnik={korisnik} uloga="admin">
                <Administracija />
              </ZasticenaRuta>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
