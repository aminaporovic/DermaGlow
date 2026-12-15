// Polje forme sa nazivom i porukom o grešci.
// Ako se proslede opcije, prikazuje se padajuća lista.
// Ako se prosledi broj redova, prikazuje se veće polje za duži tekst.
function Polje({ naziv, vrednost, promena, tip = 'text', opcije, redovi, primer, greska }) {
  const klasa = 'form-control' + (greska ? ' is-invalid' : '');
  let unos;

  if (opcije) {
    unos = (
      <select className="form-select" value={vrednost} onChange={(e) => promena(e.target.value)}>
        {opcije.map((opcija) => (
          <option key={opcija.vrednost} value={opcija.vrednost}>
            {opcija.naziv}
          </option>
        ))}
      </select>
    );
  } else if (redovi) {
    unos = (
      <textarea
        className={klasa}
        rows={redovi}
        value={vrednost}
        placeholder={primer}
        onChange={(e) => promena(e.target.value)}
      />
    );
  } else {
    unos = (
      <input
        type={tip}
        className={klasa}
        value={vrednost}
        placeholder={primer}
        onChange={(e) => promena(e.target.value)}
      />
    );
  }

  return (
    <label className="d-block mb-3">
      <span className="form-label d-block">{naziv}</span>
      {unos}
      {greska && <span className="invalid-feedback d-block">{greska}</span>}
    </label>
  );
}

export default Polje;
