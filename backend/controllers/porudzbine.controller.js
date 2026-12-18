const { Porudzbina, StavkaPorudzbine, Proizvod, Korisnik } = require('../models');

const STATUSI = ['primljena', 'poslata', 'isporucena'];

// Kupac dobija samo svoje porudžbine, a administrator sve.
async function listaPorudzbina(req, res) {
  const uslov = {};
  if (req.korisnik.uloga === 'kupac') {
    uslov.kupacId = req.korisnik.id;
  }

  const porudzbine = await Porudzbina.findAll({
    where: uslov,
    include: [
      { model: Korisnik, as: 'kupac', attributes: ['id', 'ime', 'email'] },
      {
        model: StavkaPorudzbine,
        as: 'stavke',
        attributes: ['id', 'kolicina', 'cena'],
        include: [{ model: Proizvod, as: 'proizvod', attributes: ['id', 'naziv'] }]
      }
    ],
    order: [['id', 'DESC']]
  });

  res.json(porudzbine);
}

async function napraviPorudzbinu(req, res) {
  const { adresa, stavke } = req.body || {};

  if (!adresa) {
    return res.status(400).json({ poruka: 'Adresa za isporuku je obavezna' });
  }

  if (!Array.isArray(stavke) || stavke.length === 0) {
    return res.status(400).json({ poruka: 'Korpa je prazna' });
  }

  // Prvo se proveravaju sve stavke, pa se tek onda nešto upisuje u bazu.
  const provereneStavke = [];
  let ukupno = 0;

  for (const stavka of stavke) {
    const kolicina = Number(stavka.kolicina);
    if (!Number.isInteger(kolicina) || kolicina < 1) {
      return res.status(400).json({ poruka: 'Količina mora biti ceo broj veći od nule' });
    }

    const proizvod = await Proizvod.findByPk(stavka.proizvodId);
    if (!proizvod) {
      return res.status(404).json({ poruka: 'Proizvod iz korpe više ne postoji' });
    }

    if (proizvod.zalihe < kolicina) {
      return res.status(400).json({ poruka: 'Nema dovoljno na zalihama: ' + proizvod.naziv });
    }

    provereneStavke.push({ proizvod, kolicina });
    ukupno += proizvod.cena * kolicina;
  }

  const porudzbina = await Porudzbina.create({ adresa, ukupno, kupacId: req.korisnik.id });

  for (const { proizvod, kolicina } of provereneStavke) {
    await StavkaPorudzbine.create({
      porudzbinaId: porudzbina.id,
      proizvodId: proizvod.id,
      kolicina,
      cena: proizvod.cena
    });
    // poručena količina se skida sa zaliha
    await proizvod.update({ zalihe: proizvod.zalihe - kolicina });
  }

  res.status(201).json(porudzbina);
}

async function promeniStatus(req, res) {
  const { status } = req.body || {};

  if (!STATUSI.includes(status)) {
    return res.status(400).json({ poruka: 'Status mora biti primljena, poslata ili isporucena' });
  }

  const porudzbina = await Porudzbina.findByPk(req.params.id);
  if (!porudzbina) {
    return res.status(404).json({ poruka: 'Porudžbina nije pronađena' });
  }

  await porudzbina.update({ status });
  res.json(porudzbina);
}

module.exports = { listaPorudzbina, napraviPorudzbinu, promeniStatus };
