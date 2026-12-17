// Nazivi koji se prikazuju korisniku. Ključevi su vrednosti koje se čuvaju u bazi.

// kategorija je ujedno korak rutine, pa je redosled bitan
export const kategorije = {
  ciscenje: 'Čišćenje',
  tonik: 'Tonik',
  serum: 'Serum',
  krema: 'Krema',
  spf: 'Zaštita od sunca'
};

export const tipoviKoze = {
  suva: 'Suva koža',
  masna: 'Masna koža',
  mesovita: 'Mešovita koža',
  osetljiva: 'Osetljiva koža'
};

// proizvod može da bude namenjen jednom tipu kože ili svim tipovima
export const tipoviKozeProizvoda = { ...tipoviKoze, sve: 'Svi tipovi kože' };

export const namene = {
  hidratacija: 'Hidratacija',
  akne: 'Akne i masnoća',
  bore: 'Bore',
  crvenilo: 'Crvenilo'
};

export const statusi = {
  primljena: 'Primljena',
  poslata: 'Poslata',
  isporucena: 'Isporučena'
};

// Bootstrap boja oznake za svaki status porudžbine
export const bojeStatusa = {
  primljena: 'warning',
  poslata: 'info',
  isporucena: 'success'
};

export const uloge = {
  kupac: 'Kupac',
  strucnjak: 'Stručnjak',
  admin: 'Administrator'
};

// Pretvara objekat sa nazivima u niz opcija za padajuću listu.
// Ako je zadata prva opcija, ona ima praznu vrednost (npr. „Sve kategorije“).
export function opcije(nazivi, prvaOpcija) {
  const lista = Object.keys(nazivi).map((kljuc) => ({ vrednost: kljuc, naziv: nazivi[kljuc] }));

  if (prvaOpcija) {
    lista.unshift({ vrednost: '', naziv: prvaOpcija });
  }

  return lista;
}

export function formatCene(iznos) {
  return iznos.toLocaleString('sr-RS') + ' RSD';
}

export function formatDatuma(datum) {
  return new Date(datum).toLocaleDateString('sr-RS');
}

// Prosečna ocena stručnjaka sa jednom decimalom. Ako nema recenzija, vraća null.
export function prosecnaOcena(recenzije) {
  if (recenzije.length === 0) {
    return null;
  }

  const zbir = recenzije.reduce((ukupno, recenzija) => ukupno + recenzija.ocena, 0);
  return (zbir / recenzije.length).toFixed(1);
}
