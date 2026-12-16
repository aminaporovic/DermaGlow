module.exports = (sequelize, DataTypes) => {
  const Recenzija = sequelize.define(
    'Recenzija',
    {
      // ocena sastava od 1 do 5
      ocena: { type: DataTypes.INTEGER, allowNull: false },
      komentar: { type: DataTypes.TEXT, allowNull: false },
      proizvodId: { type: DataTypes.INTEGER, allowNull: false },
      strucnjakId: { type: DataTypes.INTEGER, allowNull: false }
    },
    { tableName: 'recenzije' }
  );

  return Recenzija;
};
