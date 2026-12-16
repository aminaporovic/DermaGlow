const express = require('express');
const proizvodi = require('../controllers/proizvodi.controller');
const recenzije = require('../controllers/recenzije.controller');
const { obaveznaPrijava, samoZa } = require('../middleware/auth.middleware');

const router = express.Router();

// katalog mogu da vide svi
router.get('/', proizvodi.sviProizvodi);

// recenziju proizvoda piše samo stručnjak
router.post('/:id/recenzije', obaveznaPrijava, samoZa('strucnjak'), recenzije.dodajRecenziju);

module.exports = router;
