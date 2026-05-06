'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return [
      queryInterface.addColumn(
        'dash_users',
        'isEmailVerified',
        Sequelize.BOOLEAN
      ),
      queryInterface.addColumn(
        'dash_users',
        'token',
        Sequelize.TEXT
      ),
      queryInterface.addColumn(
        'dash_users',
        'active',
        {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        }
      ),
      queryInterface.addColumn(
        'dash_users',
        'locked',
        {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        }
      ),
   
    ];

    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('dash_users', { id: Sequelize.INTEGER });
     */
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('dash_users');
     */
  }
};
