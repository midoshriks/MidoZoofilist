'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.addColumn(
      DATABASE_TABLES.PSP_SERVICE, // name of Target model
      'criteria', // name of the key we're adding
      {
        type: Sequelize.ENUM('pending', 'completed'),
        defaultValue: 'pending'
      }
    );

    await queryInterface.addColumn(
      DATABASE_TABLES.PSP_SERVICE, // name of Target model
      'slots', // name of the key we're adding
      {
        type: Sequelize.ENUM('pending', 'completed'),
        defaultValue: 'pending'
      }
    );

    await queryInterface.addColumn(
      DATABASE_TABLES.PSP_SERVICE, // name of Target model
      'rates', // name of the key we're adding
      {
        type: Sequelize.ENUM('notStarted', 'completed'),
        defaultValue: 'notStarted'
      }
    );
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.removeColumn(DATABASE_TABLES.PSP_SERVICE, 'criteria');
    await queryInterface.removeColumn(DATABASE_TABLES.PSP_SERVICE, 'slots');
    await queryInterface.removeColumn(DATABASE_TABLES.PSP_SERVICE, 'rates');
  }
};
