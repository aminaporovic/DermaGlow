const { Proizvod, Recenzija, Korisnik } = require('../models');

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

module.exports = { sviProizvodi };
