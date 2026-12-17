import { useState, useEffect } from 'react';
import { posalji } from '../api';
import { kategorije, tipoviKoze, namene, opcije } from '../podaci';
import Kviz from '../components/Kviz';
import DetaljiProizvoda from '../components/DetaljiProizvoda';
import KarticaProizvoda from '../components/KarticaProizvoda';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

const sortiranja = [
  { vrednost: '', naziv: 'Po nazivu' },
  { vrednost: 'jeftinije', naziv: 'Jeftinije prvo' },
  { vrednost: 'skuplje', naziv: 'Skuplje prvo' }
];

function Pocetna({ korisnik, dodajUKorpu }) {
  const [proizvodi, setProizvodi] = useState([]);
  const [pretraga, setPretraga] = useState('');
  const [kategorija, setKategorija] = useState('');
  const [tipKoze, setTipKoze] = useState('');
  const [namena, setNamena] = useState('');
  const [sortiranje, setSortiranje] = useState('');
  const [izabranId, setIzabranId] = useState(null);
  const [greska, setGreska] = useState('');

  async function ucitajProizvode() {
    try {
      const podaci = await posalji('/proizvodi');
      setProizvodi(podaci);
    } catch (err) {
      setGreska(err.message);
    }
  }

  useEffect(() => {
    ucitajProizvode();
  }, []);

  function ponistiFiltere() {
    setPretraga('');
    setKategorija('');
    setTipKoze('');
    setNamena('');
    setSortiranje('');
  }

  const trazeno = pretraga.trim().toLowerCase();

  const prikazani = proizvodi.filter((p) => {
    if (trazeno && !p.naziv.toLowerCase().includes(trazeno)) {
      return false;
    }
    if (kategorija && p.kategorija !== kategorija) {
      return false;
    }
    // proizvod za sve tipove kože odgovara svakom izabranom tipu
    if (tipKoze && p.tipKoze !== tipKoze && p.tipKoze !== 'sve') {
      return false;
    }
    if (namena && p.namena !== namena) {
      return false;
    }
    return true;
  });

  // server vraća proizvode poređane po nazivu, pa se za taj redosled ništa ne menja
  if (sortiranje === 'jeftinije') {
    prikazani.sort((a, b) => a.cena - b.cena);
  }
  if (sortiranje === 'skuplje') {
    prikazani.sort((a, b) => b.cena - a.cena);
  }

  const jeKupac = korisnik && korisnik.uloga === 'kupac';
  const izabran = proizvodi.find((p) => p.id === izabranId);

  return (
    <div>
      <Kviz proizvodi={proizvodi} korisnik={korisnik} dodajUKorpu={dodajUKorpu} />

      <h1 className="h3">Katalog proizvoda</h1>

      <div className="row align-items-end">
        <div className="col-md-4 col-lg">
          <Polje naziv="Pretraga" vrednost={pretraga} promena={setPretraga} primer="naziv proizvoda" />
        </div>
        <div className="col-md-4 col-lg">
          <Polje
            naziv="Kategorija"
            vrednost={kategorija}
            promena={setKategorija}
            opcije={opcije(kategorije, 'Sve kategorije')}
          />
        </div>
        <div className="col-md-4 col-lg">
          <Polje
            naziv="Tip kože"
            vrednost={tipKoze}
            promena={setTipKoze}
            opcije={opcije(tipoviKoze, 'Svi tipovi kože')}
          />
        </div>
        <div className="col-md-4 col-lg">
          <Polje naziv="Namena" vrednost={namena} promena={setNamena} opcije={opcije(namene, 'Sve namene')} />
        </div>
        <div className="col-md-4 col-lg">
          <Polje naziv="Redosled" vrednost={sortiranje} promena={setSortiranje} opcije={sortiranja} />
        </div>
        <div className="col-auto mb-3">
          <Dugme tekst="Poništi" boja="outline-secondary" klik={ponistiFiltere} />
        </div>
      </div>

      {greska && <p className="alert alert-danger">{greska}</p>}

      <p className="text-secondary">Broj proizvoda: {prikazani.length}</p>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {prikazani.map((proizvod) => (
          <div className="col" key={proizvod.id}>
            <KarticaProizvoda proizvod={proizvod}>
              <Dugme
                tekst="Sastav i recenzije"
                boja="outline-primary"
                malo
                klik={() => setIzabranId(proizvod.id)}
              />
              {jeKupac && (
                <Dugme
                  tekst="Dodaj u korpu"
                  malo
                  iskljuceno={proizvod.zalihe === 0}
                  klik={() => dodajUKorpu(proizvod)}
                />
              )}
            </KarticaProizvoda>
          </div>
        ))}
      </div>

      {izabran && (
        <DetaljiProizvoda
          proizvod={izabran}
          korisnik={korisnik}
          zatvori={() => setIzabranId(null)}
          posleRecenzije={ucitajProizvode}
        />
      )}
    </div>
  );
}

export default Pocetna;
