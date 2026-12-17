import { kategorije, tipoviKozeProizvoda, namene, formatCene, prosecnaOcena } from '../podaci';

// Kartica jednog proizvoda. Dugmad se prosleđuju između oznaka komponente (children),
// pa se ista kartica koristi i u katalogu i u kvizu.
function KarticaProizvoda({ proizvod, children }) {
  const ocena = prosecnaOcena(proizvod.recenzije);

  let tekstOcene = 'Stručnjaci još nisu ocenili proizvod';
  if (ocena) {
    tekstOcene = 'Ocena stručnjaka: ' + ocena + ' / 5';
  }

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={'/slike/' + proizvod.kategorija + '.svg'}
        className="card-img-top kartica-slika"
        alt={kategorije[proizvod.kategorija]}
      />
      <div className="card-body d-flex flex-column">
        <div className="mb-2">
          <span className="badge text-bg-primary me-1">{kategorije[proizvod.kategorija]}</span>
          {proizvod.zalihe === 0 && (
            <span className="badge text-bg-secondary">Nema na zalihama</span>
          )}
        </div>
        <h3 className="card-title h6">{proizvod.naziv}</h3>
        <p className="text-secondary small mb-1">
          {tipoviKozeProizvoda[proizvod.tipKoze]} &middot; {namene[proizvod.namena]}
        </p>
        <p className="small mb-2">{tekstOcene}</p>
        <p className="fw-bold fs-5 mt-auto mb-2">{formatCene(proizvod.cena)}</p>
        <div className="d-flex flex-wrap gap-2">{children}</div>
      </div>
    </div>
  );
}

export default KarticaProizvoda;
