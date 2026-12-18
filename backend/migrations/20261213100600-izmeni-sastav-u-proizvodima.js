module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('proizvodi', 'sastav', {
      type: Sequelize.TEXT
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('proizvodi', 'sastav', {
      type: Sequelize.STRING
    });
  }
};
