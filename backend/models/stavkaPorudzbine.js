module.exports = (sequelize, DataTypes) => {
  const StavkaPorudzbine = sequelize.define(
    'StavkaPorudzbine',
    {
      kolicina: { type: DataTypes.INTEGER, allowNull: false },
      // cena jednog komada u trenutku poručivanja
      cena: { type: DataTypes.INTEGER, allowNull: false },
      porudzbinaId: { type: DataTypes.INTEGER, allowNull: false },
      proizvodId: { type: DataTypes.INTEGER, allowNull: false }
    },
    { tableName: 'stavke_porudzbine' }
  );

  return StavkaPorudzbine;
};
