const express = require('express');
const porudzbine = require('../controllers/porudzbine.controller');
const { obaveznaPrijava, samoZa } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', obaveznaPrijava, samoZa('kupac', 'admin'), porudzbine.listaPorudzbina);
router.post('/', obaveznaPrijava, samoZa('kupac'), porudzbine.napraviPorudzbinu);
router.put('/:id', obaveznaPrijava, samoZa('admin'), porudzbine.promeniStatus);

module.exports = router;
