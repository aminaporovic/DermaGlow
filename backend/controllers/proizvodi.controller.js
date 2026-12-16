const { Proizvod } = require('../models');

// Katalog je javan.
async function sviProizvodi(req, res) {
  const proizvodi = await Proizvod.findAll({
    order: [['naziv', 'ASC']]
  });

  res.json(proizvodi);
}

module.exports = { sviProizvodi };
