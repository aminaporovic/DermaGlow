const express = require('express');
const proizvodi = require('../controllers/proizvodi.controller');

const router = express.Router();

// katalog mogu da vide svi
router.get('/', proizvodi.sviProizvodi);

module.exports = router;
