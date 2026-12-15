const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config/config.json').development;

const sequelize = new Sequelize(config.database, config.username, config.password, {
  host: config.host,
  dialect: config.dialect,
  logging: false
});

const Korisnik = require('./korisnik')(sequelize, DataTypes);

module.exports = { sequelize, Korisnik };
