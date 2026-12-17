module.exports = (sequelize, DataTypes) => {
  const Porudzbina = sequelize.define(
    'Porudzbina',
    {
      // primljena, poslata ili isporucena
      status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'primljena' },
      adresa: { type: DataTypes.STRING, allowNull: false },
      ukupno: { type: DataTypes.INTEGER, allowNull: false },
      kupacId: { type: DataTypes.INTEGER, allowNull: false }
    },
    { tableName: 'porudzbine' }
  );

  return Porudzbina;
};
