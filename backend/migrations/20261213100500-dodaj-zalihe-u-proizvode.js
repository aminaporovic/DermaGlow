module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('proizvodi', 'zalihe', {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('proizvodi', 'zalihe');
  }
};
