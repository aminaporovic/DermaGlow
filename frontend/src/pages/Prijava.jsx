import { useState } from 'react';
import { posalji } from '../api';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

// Ista stranica služi za prijavu i za registraciju novog kupca.
function Prijava({ prijavi }) {
  const [registracija, setRegistracija] = useState(false);
  const [ime, setIme] = useState('');
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [potvrda, setPotvrda] = useState('');
  const [greskePolja, setGreskePolja] = useState({});
  const [greska, setGreska] = useState('');
  const [poruka, setPoruka] = useState('');

  function promeniRezim() {
    setRegistracija(!registracija);
    setGreskePolja({});
    setGreska('');
    setPoruka('');
  }

  // Vraća true ako su sva polja ispravno popunjena.
  function proveriUnos() {
    const greske = {};

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      greske.email = 'Unesite ispravnu email adresu';
    }

    if (registracija) {
      if (!ime.trim()) {
        greske.ime = 'Unesite ime i prezime';
      }
      if (lozinka.length < 6) {
        greske.lozinka = 'Lozinka mora imati najmanje 6 znakova';
      }
      if (potvrda !== lozinka) {
        greske.potvrda = 'Lozinke se ne poklapaju';
      }
    } else if (!lozinka) {
      greske.lozinka = 'Unesite lozinku';
    }

    setGreskePolja(greske);
    return Object.keys(greske).length === 0;
  }

  async function posaljiFormu(e) {
    e.preventDefault();
    setGreska('');
    setPoruka('');

    if (!proveriUnos()) {
      return;
    }

    try {
      if (registracija) {
        await posalji('/auth/registracija', 'POST', { ime: ime.trim(), email, lozinka });
        setRegistracija(false);
        setLozinka('');
        setPotvrda('');
        setPoruka('Nalog je napravljen. Sada možete da se prijavite.');
      } else {
        const podaci = await posalji('/auth/prijava', 'POST', { email, lozinka });
        prijavi(podaci);
      }
    } catch (err) {
      setGreska(err.message);
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h1 className="h3">{registracija ? 'Registracija' : 'Prijava'}</h1>
            {registracija && <p className="text-secondary">Novi nalog dobija ulogu kupca.</p>}

            {poruka && <p className="alert alert-success py-2">{poruka}</p>}

            <form onSubmit={posaljiFormu} noValidate>
              {registracija && (
                <Polje naziv="Ime i prezime" vrednost={ime} promena={setIme} greska={greskePolja.ime} />
              )}
              <Polje
                naziv="Email"
                tip="email"
                vrednost={email}
                promena={setEmail}
                primer="ime@primer.rs"
                greska={greskePolja.email}
              />
              <Polje
                naziv="Lozinka"
                tip="password"
                vrednost={lozinka}
                promena={setLozinka}
                greska={greskePolja.lozinka}
              />
              {registracija && (
                <Polje
                  naziv="Ponovite lozinku"
                  tip="password"
                  vrednost={potvrda}
                  promena={setPotvrda}
                  greska={greskePolja.potvrda}
                />
              )}

              {greska && <p className="alert alert-danger py-2">{greska}</p>}

              <Dugme tekst={registracija ? 'Napravi nalog' : 'Prijavi se'} tip="submit" />
            </form>

            <p className="mt-3 mb-0">
              {registracija ? 'Već imate nalog?' : 'Nemate nalog?'}{' '}
              <button type="button" className="btn btn-link p-0 align-baseline" onClick={promeniRezim}>
                {registracija ? 'Prijavite se' : 'Registrujte se'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Prijava;
