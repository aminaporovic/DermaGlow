module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('stavke_porudzbine', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      kolicina: { type: Sequelize.INTEGER, allowNull: false },
      cena: { type: Sequelize.INTEGER, allowNull: false },
      porudzbinaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'porudzbine', key: 'id' },
        onDelete: 'CASCADE'
      },
      proizvodId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'proizvodi', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('stavke_porudzbine');
  }
};
