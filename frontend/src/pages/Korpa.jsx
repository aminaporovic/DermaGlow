import { formatCene } from '../podaci';
import Dugme from '../components/Dugme';

// Stranica kupca: korpa sa izabranim proizvodima.
function Korpa({ korpa, promeniKolicinu }) {
  const ukupno = korpa.reduce((zbir, stavka) => zbir + stavka.cena * stavka.kolicina, 0);

  return (
    <div>
      <h1 className="h3">Korpa</h1>

      {korpa.length === 0 && <p>Korpa je prazna. Proizvode dodajte iz kataloga.</p>}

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
          </div>
        </div>
      )}
    </div>
  );
}

export default Korpa;
