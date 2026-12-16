import { useState } from 'react';
import { posalji } from '../api';
import { kategorije, tipoviKozeProizvoda, namene, formatCene, formatDatuma } from '../podaci';
import Polje from './Polje';
import Dugme from './Dugme';

const ocene = [5, 4, 3, 2, 1].map((broj) => ({ vrednost: broj, naziv: String(broj) }));

// Prozor sa detaljima proizvoda: opis, sastav i recenzije stručnjaka.
// Prijavljeni stručnjak ovde piše svoju recenziju.
function DetaljiProizvoda({ proizvod, korisnik, zatvori, posleRecenzije }) {
  const [ocena, setOcena] = useState('5');
  const [komentar, setKomentar] = useState('');
  const [greska, setGreska] = useState('');

  const jeStrucnjak = korisnik && korisnik.uloga === 'strucnjak';
  const vecOcenio = jeStrucnjak && proizvod.recenzije.some((r) => r.strucnjak.id === korisnik.id);

  async function sacuvajRecenziju(e) {
    e.preventDefault();
    setGreska('');

    if (!komentar.trim()) {
      setGreska('Napišite komentar o sastavu proizvoda');
      return;
    }

    try {
      const podaci = { ocena: Number(ocena), komentar: komentar.trim() };
      await posalji('/proizvodi/' + proizvod.id + '/recenzije', 'POST', podaci);
      setKomentar('');
      posleRecenzije();
    } catch (err) {
      setGreska(err.message);
    }
  }

  return (
    <div className="modal d-block pozadina-prozora">
      <div className="modal-dialog modal-lg modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title h5">{proizvod.naziv}</h2>
            <button type="button" className="btn-close" aria-label="Zatvori" onClick={zatvori}></button>
          </div>

          <div className="modal-body">
            <p className="text-secondary mb-2">
              {kategorije[proizvod.kategorija]} &middot; {tipoviKozeProizvoda[proizvod.tipKoze]} &middot;{' '}
              {namene[proizvod.namena]}
            </p>
            <p>{proizvod.opis}</p>
            <p className="fw-bold fs-5">{formatCene(proizvod.cena)}</p>

            <h3 className="h6">Sastav</h3>
            <p className="small">{proizvod.sastav || 'Sastav nije unet.'}</p>

            <h3 className="h6">Recenzije stručnjaka</h3>
            {proizvod.recenzije.length === 0 && <p className="small">Još nema recenzija za ovaj proizvod.</p>}
            {proizvod.recenzije.map((recenzija) => (
              <div className="border rounded p-2 mb-2" key={recenzija.id}>
                <div className="d-flex justify-content-between small">
                  <strong>{recenzija.strucnjak.ime}</strong>
                  <span className="text-secondary">{formatDatuma(recenzija.createdAt)}</span>
                </div>
                <div className="small">Ocena sastava: {recenzija.ocena} / 5</div>
                <p className="small mb-0">{recenzija.komentar}</p>
              </div>
            ))}

            {vecOcenio && <p className="alert alert-light py-2 mt-3 mb-0">Već ste napisali recenziju za ovaj proizvod.</p>}

            {jeStrucnjak && !vecOcenio && (
              <form className="border-top pt-3 mt-3" onSubmit={sacuvajRecenziju}>
                <h3 className="h6">Vaša recenzija</h3>
                <Polje naziv="Ocena sastava" vrednost={ocena} promena={setOcena} opcije={ocene} />
                <Polje
                  naziv="Komentar"
                  vrednost={komentar}
                  promena={setKomentar}
                  redovi={3}
                  primer="Šta je dobro, a šta loše u sastavu proizvoda?"
                  greska={greska}
                />
                <Dugme tekst="Sačuvaj recenziju" tip="submit" />
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetaljiProizvoda;
