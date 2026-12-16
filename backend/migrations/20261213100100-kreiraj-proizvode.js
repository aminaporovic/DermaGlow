module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('proizvodi', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      naziv: { type: Sequelize.STRING, allowNull: false },
      opis: { type: Sequelize.STRING },
      sastav: { type: Sequelize.STRING },
      kategorija: { type: Sequelize.STRING, allowNull: false },
      tipKoze: { type: Sequelize.STRING, allowNull: false },
      namena: { type: Sequelize.STRING, allowNull: false },
      cena: { type: Sequelize.INTEGER, allowNull: false },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('proizvodi');
  }
};
