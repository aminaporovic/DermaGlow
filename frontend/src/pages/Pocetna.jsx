import { useState, useEffect } from 'react';
import { posalji } from '../api';
import KarticaProizvoda from '../components/KarticaProizvoda';

function Pocetna() {
  const [proizvodi, setProizvodi] = useState([]);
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

  return (
    <div>
      <h1 className="h3">Katalog proizvoda</h1>

      {greska && <p className="alert alert-danger">{greska}</p>}

      <p className="text-secondary">Broj proizvoda: {proizvodi.length}</p>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {proizvodi.map((proizvod) => (
          <div className="col" key={proizvod.id}>
            <KarticaProizvoda proizvod={proizvod} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pocetna;
