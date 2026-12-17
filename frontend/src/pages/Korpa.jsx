import { useState, useEffect } from 'react';
import { posalji } from '../api';
import { statusi, bojeStatusa, formatCene, formatDatuma } from '../podaci';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

// Stranica kupca: korpa sa poručivanjem i pregled njegovih porudžbina.
function Korpa({ korpa, promeniKolicinu, isprazniKorpu }) {
  const [porudzbine, setPorudzbine] = useState([]);
  const [adresa, setAdresa] = useState('');
  const [poruka, setPoruka] = useState('');
  const [greska, setGreska] = useState('');

  async function ucitajPorudzbine() {
    try {
      const podaci = await posalji('/porudzbine');
      setPorudzbine(podaci);
    } catch (err) {
      setGreska(err.message);
    }
  }

  useEffect(() => {
    ucitajPorudzbine();
  }, []);

  const ukupno = korpa.reduce((zbir, stavka) => zbir + stavka.cena * stavka.kolicina, 0);

  async function poruci(e) {
    e.preventDefault();
    setPoruka('');
    setGreska('');

    if (!adresa.trim()) {
      setGreska('Unesite adresu za isporuku');
      return;
    }

    try {
      const stavke = korpa.map((stavka) => ({ proizvodId: stavka.id, kolicina: stavka.kolicina }));
      await posalji('/porudzbine', 'POST', { adresa: adresa.trim(), stavke });
      isprazniKorpu();
      setAdresa('');
      setPoruka('Porudžbina je primljena. Njen status možete da pratite u listi ispod.');
      await ucitajPorudzbine();
    } catch (err) {
      setGreska(err.message);
    }
  }

  return (
    <div>
      <h1 className="h3">Korpa</h1>

      {poruka && <p className="alert alert-success">{poruka}</p>}
      {greska && <p className="alert alert-danger">{greska}</p>}

      {korpa.length === 0 && <p>Korpa je prazna. Proizvode dodajte iz kataloga ili preko kviza.</p>}

      {korpa.length > 0 && (
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Proizvod</th>
                  <th className="text-end">Cena</th>
                  <th className="text-center">Količina</th>
                  <th className="text-end">Iznos</th>
                </tr>
              </thead>
              <tbody>
                {korpa.map((stavka) => (
                  <tr key={stavka.id}>
                    <td>{stavka.naziv}</td>
                    <td className="text-end">{formatCene(stavka.cena)}</td>
                    <td className="text-center text-nowrap">
                      <Dugme
                        tekst="−"
                        boja="outline-secondary"
                        malo
                        klik={() => promeniKolicinu(stavka.id, stavka.kolicina - 1)}
                      />
                      <span className="mx-3">{stavka.kolicina}</span>
                      <Dugme
                        tekst="+"
                        boja="outline-secondary"
                        malo
                        klik={() => promeniKolicinu(stavka.id, stavka.kolicina + 1)}
                      />
                    </td>
                    <td className="text-end">{formatCene(stavka.cena * stavka.kolicina)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan="3">Ukupno</th>
                  <th className="text-end">{formatCene(ukupno)}</th>
                </tr>
              </tfoot>
            </table>

            <form className="row align-items-end" onSubmit={poruci}>
              <div className="col-md-8">
                <Polje
                  naziv="Adresa za isporuku"
                  vrednost={adresa}
                  promena={setAdresa}
                  primer="ulica i broj, mesto"
                />
              </div>
              <div className="col-md-4 mb-3">
                <Dugme tekst="Poruči" tip="submit" />
              </div>
            </form>
          </div>
        </div>
      )}

      <h2 className="h4 mt-4">Moje porudžbine</h2>

      {porudzbine.length === 0 && <p>Još nemate nijednu porudžbinu.</p>}

      {porudzbine.length > 0 && (
        <div className="card shadow-sm">
          <div className="card-body">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Broj</th>
                  <th>Datum</th>
                  <th>Proizvodi</th>
                  <th className="text-end">Ukupno</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {porudzbine.map((porudzbina) => (
                  <tr key={porudzbina.id}>
                    <td>{porudzbina.id}</td>
                    <td>{formatDatuma(porudzbina.createdAt)}</td>
                    <td>
                      {porudzbina.stavke.map((stavka) => (
                        <div key={stavka.id}>
                          {stavka.proizvod.naziv} &times; {stavka.kolicina}
                        </div>
                      ))}
                    </td>
                    <td className="text-end">{formatCene(porudzbina.ukupno)}</td>
                    <td>
                      <span className={'badge text-bg-' + bojeStatusa[porudzbina.status]}>
                        {statusi[porudzbina.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Korpa;
