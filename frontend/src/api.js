const ADRESA_API = 'http://localhost:5000/api';

// Šalje zahtev serveru i vraća podatke iz odgovora.
// Ako server odgovori greškom, baca grešku sa porukom koju je server poslao.
export async function posalji(putanja, metoda = 'GET', telo) {
  const opcije = { method: metoda, headers: {} };

  // token prijavljenog korisnika se šalje uz svaki zahtev
  const token = localStorage.getItem('token');
  if (token) {
    opcije.headers.Authorization = 'Bearer ' + token;
  }

  if (telo) {
    opcije.headers['Content-Type'] = 'application/json';
    opcije.body = JSON.stringify(telo);
  }

  let odgovor;
  try {
    odgovor = await fetch(ADRESA_API + putanja, opcije);
  } catch (greska) {
    throw new Error('Server trenutno nije dostupan');
  }

  const podaci = await odgovor.json();

  if (!odgovor.ok) {
    throw new Error(podaci.poruka);
  }

  return podaci;
}
