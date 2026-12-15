module.exports = (sequelize, DataTypes) => {
  const Korisnik = sequelize.define(
    'Korisnik',
    {
      ime: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      lozinka: { type: DataTypes.STRING, allowNull: false },
      // kupac, strucnjak ili admin
      uloga: { type: DataTypes.STRING, allowNull: false, defaultValue: 'kupac' }
    },
    { tableName: 'korisnici' }
  );

  return Korisnik;
};
