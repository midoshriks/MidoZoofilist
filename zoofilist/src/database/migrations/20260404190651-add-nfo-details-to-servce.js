'use strict';
const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.SERVICE, 'infoTitle', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn(DATABASE_TABLES.SERVICE, 'infoDescription', {
      type: Sequelize.TEXT,
      allowNull: true,
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.SERVICE, 'infoTitle');
    await queryInterface.removeColumn(DATABASE_TABLES.SERVICE, 'infoDescription');
  }
};
