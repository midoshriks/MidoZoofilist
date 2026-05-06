'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return [
      queryInterface.addColumn(
        'dash_users',
        'failedAttempts',
        {
          type: Sequelize.INTEGER,
          defaultValue: 0,
          allowNull: false
        }
      )
    ]
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('dash-users', { id: Sequelize.INTEGER });
     */
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('dash-users');
     */
  }
};
