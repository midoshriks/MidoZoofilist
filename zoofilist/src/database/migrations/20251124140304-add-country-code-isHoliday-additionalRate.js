'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.ADDITIONAL_RATE, 'isHoliday', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });
    await queryInterface.addColumn(DATABASE_TABLES.ADDITIONAL_RATE, 'countryCode', {
      type: Sequelize.STRING,
      defaultValue: 'USA'
    });
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.removeColumn(DATABASE_TABLES.ADDITIONAL_RATE, 'isHoliday');
    await queryInterface.removeColumn(DATABASE_TABLES.ADDITIONAL_RATE, 'countryCode');
  }
};
