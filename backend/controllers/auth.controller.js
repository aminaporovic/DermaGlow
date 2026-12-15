const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Korisnik } = require('../models');
const { JWT_TAJNA } = require('../middleware/auth.middleware');

async function registracija(req, res) {
  const { ime, email, lozinka } = req.body || {};

  if (!ime || !email || !lozinka) {
    return res.status(400).json({ poruka: 'Ime, email i lozinka su obavezni' });
  }

  if (ime.length > 255 || email.length > 255) {
    return res.status(400).json({ poruka: 'Ime i email mogu imati najviše 255 znakova' });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ poruka: 'Email adresa nije ispravna' });
  }

  if (lozinka.length < 6) {
    return res.status(400).json({ poruka: 'Lozinka mora imati najmanje 6 znakova' });
  }

  const postojeci = await Korisnik.findOne({ where: { email } });
  if (postojeci) {
    return res.status(409).json({ poruka: 'Nalog sa ovom email adresom već postoji' });
  }

  // u bazu se upisuje heš lozinke, a novi nalog uvek dobija ulogu kupca
  const hes = await bcrypt.hash(lozinka, 10);
  const korisnik = await Korisnik.create({ ime, email, lozinka: hes, uloga: 'kupac' });

  res.status(201).json({
    id: korisnik.id,
    ime: korisnik.ime,
    email: korisnik.email,
    uloga: korisnik.uloga
  });
}

async function prijava(req, res) {
  const { email, lozinka } = req.body || {};

  if (!email || !lozinka) {
    return res.status(400).json({ poruka: 'Unesite email i lozinku' });
  }

  const korisnik = await Korisnik.findOne({ where: { email } });
  if (!korisnik) {
    return res.status(401).json({ poruka: 'Pogrešan email ili lozinka' });
  }

  const lozinkaJeTacna = await bcrypt.compare(lozinka, korisnik.lozinka);
  if (!lozinkaJeTacna) {
    return res.status(401).json({ poruka: 'Pogrešan email ili lozinka' });
  }

  // u token se upisuju id i uloga korisnika, a token važi jedan dan
  const sadrzajTokena = { id: korisnik.id, uloga: korisnik.uloga };
  const token = jwt.sign(sadrzajTokena, JWT_TAJNA, { expiresIn: '1d' });

  res.json({
    token,
    korisnik: {
      id: korisnik.id,
      ime: korisnik.ime,
      email: korisnik.email,
      uloga: korisnik.uloga
    }
  });
}

// Token se čuva u pregledaču, pa ga pri odjavi briše frontend.
function odjava(req, res) {
  res.json({ poruka: 'Uspešno ste se odjavili' });
}

module.exports = { registracija, prijava, odjava };
