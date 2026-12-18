const { Proizvod, Recenzija, Korisnik, StavkaPorudzbine } = require('../models');

const KATEGORIJE = ['ciscenje', 'tonik', 'serum', 'krema', 'spf'];
const TIPOVI_KOZE = ['suva', 'masna', 'mesovita', 'osetljiva', 'sve'];
const NAMENE = ['hidratacija', 'akne', 'bore', 'crvenilo'];

// Iz poslatih podataka uzima samo polja proizvoda. Cena i zalihe se pretvaraju u brojeve.
function procitajProizvod(telo) {
  return {
    naziv: telo.naziv,
    opis: telo.opis,
    sastav: telo.sastav,
    kategorija: telo.kategorija,
    tipKoze: telo.tipKoze,
    namena: telo.namena,
    cena: Number(telo.cena),
    zalihe: Number(telo.zalihe)
  };
}

// Vraća poruku o grešci, ili null ako su podaci ispravni.
function proveriProizvod(proizvod) {
  if (!proizvod.naziv || !proizvod.kategorija || !proizvod.tipKoze || !proizvod.namena) {
    return 'Naziv, kategorija, tip kože i namena su obavezni';
  }

  if (proizvod.naziv.length > 255 || (proizvod.opis && proizvod.opis.length > 255)) {
    return 'Naziv i opis mogu imati najviše 255 znakova';
  }

  if (!KATEGORIJE.includes(proizvod.kategorija)) {
    return 'Kategorija nije ispravna';
  }

  if (!TIPOVI_KOZE.includes(proizvod.tipKoze)) {
    return 'Tip kože nije ispravan';
  }

  if (!NAMENE.includes(proizvod.namena)) {
    return 'Namena nije ispravna';
  }

  if (!Number.isInteger(proizvod.cena) || proizvod.cena <= 0) {
    return 'Cena mora biti ceo broj veći od nule';
  }

  if (!Number.isInteger(proizvod.zalihe) || proizvod.zalihe < 0) {
    return 'Zalihe moraju biti ceo broj koji nije manji od nule';
  }

  return null;
}

// Katalog je javan. Uz svaki proizvod se šalju i recenzije stručnjaka.
async function sviProizvodi(req, res) {
  const proizvodi = await Proizvod.findAll({
    include: [
      {
        model: Recenzija,
        as: 'recenzije',
        attributes: ['id', 'ocena', 'komentar', 'createdAt'],
        include: [{ model: Korisnik, as: 'strucnjak', attributes: ['id', 'ime'] }]
      }
    ],
    order: [['naziv', 'ASC']]
  });

  res.json(proizvodi);
}

async function dodajProizvod(req, res) {
  const podaci = procitajProizvod(req.body || {});

  const greska = proveriProizvod(podaci);
  if (greska) {
    return res.status(400).json({ poruka: greska });
  }

  const proizvod = await Proizvod.create(podaci);
  res.status(201).json(proizvod);
}

async function izmeniProizvod(req, res) {
  const proizvod = await Proizvod.findByPk(req.params.id);
  if (!proizvod) {
    return res.status(404).json({ poruka: 'Proizvod nije pronađen' });
  }

  const podaci = procitajProizvod(req.body || {});

  const greska = proveriProizvod(podaci);
  if (greska) {
    return res.status(400).json({ poruka: greska });
  }

  await proizvod.update(podaci);
  res.json(proizvod);
}

async function obrisiProizvod(req, res) {
  const proizvod = await Proizvod.findByPk(req.params.id);
  if (!proizvod) {
    return res.status(404).json({ poruka: 'Proizvod nije pronađen' });
  }

  // proizvod koji se nalazi u nekoj porudžbini mora da ostane u bazi
  const brojStavki = await StavkaPorudzbine.count({ where: { proizvodId: proizvod.id } });
  if (brojStavki > 0) {
    return res.status(400).json({ poruka: 'Proizvod je već poručivan, pa ne može da se obriše' });
  }

  await proizvod.destroy();
  res.json({ poruka: 'Proizvod je obrisan' });
}

module.exports = { sviProizvodi, dodajProizvod, izmeniProizvod, obrisiProizvod };
