module.exports = (sequelize, DataTypes) => {
  const Proizvod = sequelize.define(
    'Proizvod',
    {
      naziv: { type: DataTypes.STRING, allowNull: false },
      opis: { type: DataTypes.STRING },
      sastav: { type: DataTypes.STRING },
      // kategorija je ujedno korak rutine: ciscenje, tonik, serum, krema ili spf
      kategorija: { type: DataTypes.STRING, allowNull: false },
      tipKoze: { type: DataTypes.STRING, allowNull: false },
      namena: { type: DataTypes.STRING, allowNull: false },
      cena: { type: DataTypes.INTEGER, allowNull: false },
      zalihe: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
    },
    { tableName: 'proizvodi' }
  );

  return Proizvod;
};
