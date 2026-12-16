const { Recenzija, Proizvod } = require('../models');

// Stručnjak ocenjuje sastav proizvoda čiji je id u adresi.
async function dodajRecenziju(req, res) {
  const { ocena, komentar } = req.body || {};

  const proizvod = await Proizvod.findByPk(req.params.id);
  if (!proizvod) {
    return res.status(404).json({ poruka: 'Proizvod nije pronađen' });
  }

  if (!Number.isInteger(ocena) || ocena < 1 || ocena > 5) {
    return res.status(400).json({ poruka: 'Ocena mora biti ceo broj od 1 do 5' });
  }

  if (!komentar) {
    return res.status(400).json({ poruka: 'Komentar je obavezan' });
  }

  // jedan stručnjak može da napiše jednu recenziju za isti proizvod
  const postojeca = await Recenzija.findOne({
    where: { proizvodId: proizvod.id, strucnjakId: req.korisnik.id }
  });
  if (postojeca) {
    return res.status(409).json({ poruka: 'Već ste napisali recenziju za ovaj proizvod' });
  }

  const recenzija = await Recenzija.create({
    ocena,
    komentar,
    proizvodId: proizvod.id,
    strucnjakId: req.korisnik.id
  });

  res.status(201).json(recenzija);
}

module.exports = { dodajRecenziju };
