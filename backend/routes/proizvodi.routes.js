const express = require('express');
const proizvodi = require('../controllers/proizvodi.controller');
const recenzije = require('../controllers/recenzije.controller');
const { obaveznaPrijava, samoZa } = require('../middleware/auth.middleware');

const router = express.Router();

// katalog mogu da vide svi
router.get('/', proizvodi.sviProizvodi);

// proizvode dodaje, menja i briše samo administrator
router.post('/', obaveznaPrijava, samoZa('admin'), proizvodi.dodajProizvod);
router.put('/:id', obaveznaPrijava, samoZa('admin'), proizvodi.izmeniProizvod);
router.delete('/:id', obaveznaPrijava, samoZa('admin'), proizvodi.obrisiProizvod);

// recenziju proizvoda piše samo stručnjak
router.post('/:id/recenzije', obaveznaPrijava, samoZa('strucnjak'), recenzije.dodajRecenziju);

module.exports = router;
