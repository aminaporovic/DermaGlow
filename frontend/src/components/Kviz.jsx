import { useState } from 'react';
import { kategorije, tipoviKoze, namene, opcije, formatCene } from '../podaci';
import Polje from './Polje';
import Dugme from './Dugme';
import KarticaProizvoda from './KarticaProizvoda';

// Kviz na osnovu dva odgovora preporučuje rutinu: po jedan proizvod za svaki korak nege.
function Kviz({ proizvodi, korisnik, dodajUKorpu }) {
  const [tipKoze, setTipKoze] = useState('');
  const [potreba, setPotreba] = useState('');
  const [rutina, setRutina] = useState(null);
  const [poruka, setPoruka] = useState('');

  function preporuciRutinu() {
    if (!tipKoze || !potreba) {
      setRutina(null);
      setPoruka('Odgovorite na oba pitanja.');
      return;
    }

    const izabrani = [];

    for (const korak of Object.keys(kategorije)) {
      // u obzir dolaze proizvodi koji su na zalihama i odgovaraju izabranom tipu kože
      const odgovarajuci = proizvodi.filter((p) => {
        const zaTipKoze = p.tipKoze === tipKoze || p.tipKoze === 'sve';
        return p.kategorija === korak && p.zalihe > 0 && zaTipKoze;
      });

      // prednost ima proizvod koji rešava izabranu potrebu
      const najbolji = odgovarajuci.find((p) => p.namena === potreba) || odgovarajuci[0];

      if (najbolji) {
        izabrani.push(najbolji);
      }
    }

    setRutina(izabrani);
    setPoruka(izabrani.length === 0 ? 'Za izabrane odgovore trenutno nema proizvoda.' : '');
  }

  function dodajRutinuUKorpu() {
    rutina.forEach((proizvod) => dodajUKorpu(proizvod));
    setPoruka('Rutina je dodata u korpu.');
  }

  const jeKupac = korisnik && korisnik.uloga === 'kupac';
  const cenaRutine = rutina ? rutina.reduce((zbir, p) => zbir + p.cena, 0) : 0;

  return (
    <section className="kviz rounded-3 p-4 mb-4">
      <h2 className="h4">Kviz: pronađite svoju rutinu</h2>
      <p className="text-secondary">
        Odgovorite na dva pitanja, a mi predlažemo po jedan proizvod za svaki korak nege.
      </p>

      <div className="row align-items-end">
        <div className="col-md-4">
          <Polje
            naziv="1. Kakav je vaš tip kože?"
            vrednost={tipKoze}
            promena={setTipKoze}
            opcije={opcije(tipoviKoze, 'Izaberite tip kože')}
          />
        </div>
        <div className="col-md-4">
          <Polje
            naziv="2. Šta želite da rešite?"
            vrednost={potreba}
            promena={setPotreba}
            opcije={opcije(namene, 'Izaberite potrebu')}
          />
        </div>
        <div className="col-md-4 mb-3">
          <Dugme tekst="Preporuči rutinu" klik={preporuciRutinu} />
        </div>
      </div>

      {poruka && <p className="alert alert-light py-2 mb-3">{poruka}</p>}

      {rutina && rutina.length > 0 && (
        <div>
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3">
            {rutina.map((proizvod) => (
              <div className="col" key={proizvod.id}>
                <KarticaProizvoda proizvod={proizvod} />
              </div>
            ))}
          </div>

          <div className="d-flex flex-wrap align-items-center gap-3 mt-3">
            <strong>Cena rutine: {formatCene(cenaRutine)}</strong>
            {jeKupac ? (
              <Dugme tekst="Dodaj rutinu u korpu" klik={dodajRutinuUKorpu} />
            ) : (
              <span className="text-secondary">Prijavite se kao kupac da biste rutinu dodali u korpu.</span>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Kviz;
