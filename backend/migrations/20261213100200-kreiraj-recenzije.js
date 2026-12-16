module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('recenzije', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      ocena: { type: Sequelize.INTEGER, allowNull: false },
      komentar: { type: Sequelize.TEXT, allowNull: false },
      proizvodId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'proizvodi', key: 'id' },
        onDelete: 'CASCADE'
      },
      strucnjakId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'korisnici', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('recenzije');
  }
};
