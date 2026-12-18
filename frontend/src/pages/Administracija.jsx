import { useState, useEffect } from 'react';
import { posalji } from '../api';
import { kategorije, tipoviKozeProizvoda, namene, statusi, opcije, formatCene, formatDatuma } from '../podaci';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

const praznaForma = {
  naziv: '',
  opis: '',
  sastav: '',
  kategorija: 'ciscenje',
  tipKoze: 'sve',
  namena: 'hidratacija',
  cena: '',
  zalihe: ''
};

// Stranica administratora: upravljanje proizvodima i statusima porudžbina.
function Administracija() {
  const [proizvodi, setProizvodi] = useState([]);
  const [porudzbine, setPorudzbine] = useState([]);
  const [forma, setForma] = useState(praznaForma);
  const [idIzmene, setIdIzmene] = useState(null);
  const [poruka, setPoruka] = useState('');
  const [greska, setGreska] = useState('');

  async function ucitajPodatke() {
    try {
      const podaciProizvoda = await posalji('/proizvodi');
      const podaciPorudzbina = await posalji('/porudzbine');
      setProizvodi(podaciProizvoda);
      setPorudzbine(podaciPorudzbina);
    } catch (err) {
      setGreska(err.message);
    }
  }

  useEffect(() => {
    ucitajPodatke();
  }, []);

  function promeniPolje(polje, vrednost) {
    setForma({ ...forma, [polje]: vrednost });
  }

  // Podaci izabranog proizvoda se upisuju u formu na vrhu stranice.
  function zapocniIzmenu(proizvod) {
    setIdIzmene(proizvod.id);
    setForma({
      naziv: proizvod.naziv,
      opis: proizvod.opis || '',
      sastav: proizvod.sastav || '',
      kategorija: proizvod.kategorija,
      tipKoze: proizvod.tipKoze,
      namena: proizvod.namena,
      cena: proizvod.cena,
      zalihe: proizvod.zalihe
    });
    setPoruka('');
    setGreska('');
    window.scrollTo(0, 0);
  }

  function ocistiFormu() {
    setIdIzmene(null);
    setForma(praznaForma);
  }

  async function sacuvajProizvod(e) {
    e.preventDefault();
    setPoruka('');
    setGreska('');

    if (!forma.naziv.trim() || forma.cena === '' || forma.zalihe === '') {
      setGreska('Naziv, cena i zalihe su obavezni');
      return;
    }

    const podaci = {
      ...forma,
      naziv: forma.naziv.trim(),
      cena: Number(forma.cena),
      zalihe: Number(forma.zalihe)
    };

    try {
      if (idIzmene) {
        await posalji('/proizvodi/' + idIzmene, 'PUT', podaci);
        setPoruka('Proizvod je izmenjen.');
      } else {
        await posalji('/proizvodi', 'POST', podaci);
        setPoruka('Proizvod je dodat.');
      }
      ocistiFormu();
      await ucitajPodatke();
    } catch (err) {
      setGreska(err.message);
    }
  }

  async function obrisiProizvod(proizvod) {
    if (!window.confirm('Obrisati proizvod "' + proizvod.naziv + '"?')) {
      return;
    }

    setPoruka('');
    setGreska('');

    try {
      await posalji('/proizvodi/' + proizvod.id, 'DELETE');
      setPoruka('Proizvod je obrisan.');
      await ucitajPodatke();
    } catch (err) {
      setGreska(err.message);
    }
  }

  async function promeniStatus(id, status) {
    setPoruka('');
    setGreska('');

    try {
      await posalji('/porudzbine/' + id, 'PUT', { status });
      setPoruka('Status porudžbine broj ' + id + ' je promenjen.');
      await ucitajPodatke();
    } catch (err) {
      setGreska(err.message);
    }
  }

  return (
    <div>
      <h1 className="h3">Administracija</h1>

      {/* poruka stoji na vrhu ekrana, pa se vidi i kad je stranica pomerena nadole */}
      {(poruka || greska) && (
        <div className={'alert d-flex gap-3 shadow obavestenje alert-' + (greska ? 'danger' : 'success')}>
          <span>{greska || poruka}</span>
          <button
            type="button"
            className="btn-close ms-auto"
            aria-label="Zatvori"
            onClick={() => {
              setPoruka('');
              setGreska('');
            }}
          ></button>
        </div>
      )}

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5">{idIzmene ? 'Izmena proizvoda' : 'Novi proizvod'}</h2>

          <form onSubmit={sacuvajProizvod}>
            <div className="row">
              <div className="col-md-6">
                <Polje naziv="Naziv" vrednost={forma.naziv} promena={(v) => promeniPolje('naziv', v)} />
              </div>
              <div className="col-md-3">
                <Polje
                  naziv="Cena (RSD)"
                  tip="number"
                  vrednost={forma.cena}
                  promena={(v) => promeniPolje('cena', v)}
                />
              </div>
              <div className="col-md-3">
                <Polje
                  naziv="Zalihe (komada)"
                  tip="number"
                  vrednost={forma.zalihe}
                  promena={(v) => promeniPolje('zalihe', v)}
                />
              </div>
              <div className="col-md-4">
                <Polje
                  naziv="Kategorija"
                  vrednost={forma.kategorija}
                  promena={(v) => promeniPolje('kategorija', v)}
                  opcije={opcije(kategorije)}
                />
              </div>
              <div className="col-md-4">
                <Polje
                  naziv="Tip kože"
                  vrednost={forma.tipKoze}
                  promena={(v) => promeniPolje('tipKoze', v)}
                  opcije={opcije(tipoviKozeProizvoda)}
                />
              </div>
              <div className="col-md-4">
                <Polje
                  naziv="Namena"
                  vrednost={forma.namena}
                  promena={(v) => promeniPolje('namena', v)}
                  opcije={opcije(namene)}
                />
              </div>
              <div className="col-md-6">
                <Polje naziv="Opis" redovi={2} vrednost={forma.opis} promena={(v) => promeniPolje('opis', v)} />
              </div>
              <div className="col-md-6">
                <Polje
                  naziv="Sastav"
                  redovi={2}
                  vrednost={forma.sastav}
                  promena={(v) => promeniPolje('sastav', v)}
                  primer="Aqua, Glycerin, ..."
                />
              </div>
            </div>

            <div className="d-flex gap-2">
              <Dugme tekst={idIzmene ? 'Sačuvaj izmene' : 'Dodaj proizvod'} tip="submit" />
              {idIzmene && <Dugme tekst="Odustani" boja="outline-secondary" klik={ocistiFormu} />}
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5">Proizvodi</h2>
          <div className="table-responsive">
            <table className="table table-sm align-middle mb-0">
              <thead>
                <tr>
                  <th>Naziv</th>
                  <th>Kategorija</th>
                  <th>Tip kože</th>
                  <th>Namena</th>
                  <th className="text-end">Cena</th>
                  <th className="text-end">Zalihe</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {proizvodi.map((proizvod) => (
                  <tr key={proizvod.id}>
                    <td>{proizvod.naziv}</td>
                    <td>{kategorije[proizvod.kategorija]}</td>
                    <td>{tipoviKozeProizvoda[proizvod.tipKoze]}</td>
                    <td>{namene[proizvod.namena]}</td>
                    <td className="text-end text-nowrap">{formatCene(proizvod.cena)}</td>
                    <td className={'text-end' + (proizvod.zalihe === 0 ? ' text-danger fw-bold' : '')}>
                      {proizvod.zalihe}
                    </td>
                    <td className="text-end text-nowrap">
                      <Dugme tekst="Izmeni" boja="outline-secondary" malo klik={() => zapocniIzmenu(proizvod)} />{' '}
                      <Dugme tekst="Obriši" boja="outline-danger" malo klik={() => obrisiProizvod(proizvod)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <h2 className="h5">Porudžbine</h2>
          <div className="table-responsive">
            <table className="table table-sm align-middle mb-0">
              <thead>
                <tr>
                  <th>Broj</th>
                  <th>Kupac</th>
                  <th>Datum</th>
                  <th>Proizvodi</th>
                  <th>Adresa</th>
                  <th className="text-end">Ukupno</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {porudzbine.map((porudzbina) => (
                  <tr key={porudzbina.id}>
                    <td>{porudzbina.id}</td>
                    <td>{porudzbina.kupac.ime}</td>
                    <td className="text-nowrap">{formatDatuma(porudzbina.createdAt)}</td>
                    <td>
                      {porudzbina.stavke.map((stavka) => (
                        <div key={stavka.id}>
                          {stavka.proizvod.naziv} &times; {stavka.kolicina}
                        </div>
                      ))}
                    </td>
                    <td>{porudzbina.adresa}</td>
                    <td className="text-end text-nowrap">{formatCene(porudzbina.ukupno)}</td>
                    <td>
                      <select
                        className="form-select form-select-sm w-auto"
                        value={porudzbina.status}
                        onChange={(e) => promeniStatus(porudzbina.id, e.target.value)}
                      >
                        {opcije(statusi).map((opcija) => (
                          <option key={opcija.vrednost} value={opcija.vrednost}>
                            {opcija.naziv}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Administracija;
