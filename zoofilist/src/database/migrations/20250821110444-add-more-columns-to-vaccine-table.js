'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.PET_VACCINES, 'takenDate', {
      type: Sequelize.DATE,
      allowNull: true
    });

    await queryInterface.addColumn(DATABASE_TABLES.PET_VACCINES, 'notes', {
      type: Sequelize.STRING,
      allowNull: true
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.PET_VACCINES, 'takenDate');
    await queryInterface.removeColumn(DATABASE_TABLES.PET_VACCINES, 'notes');
  }
};
