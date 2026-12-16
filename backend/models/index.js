const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config/config.json').development;

const sequelize = new Sequelize(config.database, config.username, config.password, {
  host: config.host,
  dialect: config.dialect,
  logging: false
});

const Korisnik = require('./korisnik')(sequelize, DataTypes);
const Proizvod = require('./proizvod')(sequelize, DataTypes);
const Recenzija = require('./recenzija')(sequelize, DataTypes);

// proizvod ima više recenzija, a svaku recenziju je napisao jedan stručnjak
Proizvod.hasMany(Recenzija, { as: 'recenzije', foreignKey: 'proizvodId' });
Recenzija.belongsTo(Proizvod, { as: 'proizvod', foreignKey: 'proizvodId' });
Korisnik.hasMany(Recenzija, { as: 'recenzije', foreignKey: 'strucnjakId' });
Recenzija.belongsTo(Korisnik, { as: 'strucnjak', foreignKey: 'strucnjakId' });

module.exports = { sequelize, Korisnik, Proizvod, Recenzija };
