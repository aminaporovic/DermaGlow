const express = require('express');
const auth = require('../controllers/auth.controller');
const { obaveznaPrijava } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/registracija', auth.registracija);
router.post('/prijava', auth.prijava);
router.post('/odjava', obaveznaPrijava, auth.odjava);

module.exports = router;
