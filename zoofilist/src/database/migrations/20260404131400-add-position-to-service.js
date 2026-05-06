'use strict';
const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.SERVICE, 'position', {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 100 // Default position for existing records
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.SERVICE, 'position');
  }
};
