module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('porudzbine', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      status: { type: Sequelize.STRING, allowNull: false, defaultValue: 'primljena' },
      adresa: { type: Sequelize.STRING, allowNull: false },
      ukupno: { type: Sequelize.INTEGER, allowNull: false },
      kupacId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'korisnici', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('porudzbine');
  }
};
