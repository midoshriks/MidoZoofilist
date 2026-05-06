'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.INSURANCE_TYPE, 'title', {
      type: Sequelize.STRING,
      allowNull: false,
    });
    await queryInterface.addColumn(DATABASE_TABLES.INSURANCE_TYPE, 'subtitle', {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.INSURANCE_TYPE, 'title');
    await queryInterface.removeColumn(DATABASE_TABLES.INSURANCE_TYPE, 'subtitle');
  }
};
