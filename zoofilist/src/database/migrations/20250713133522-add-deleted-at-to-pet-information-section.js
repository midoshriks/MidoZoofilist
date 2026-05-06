'use strict';

const { DATABASE_TABLES } = require("../../constants/model-names.constant");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn(DATABASE_TABLES.PET_INFORMATION_SECTION, 'deletedAt', {
      type: Sequelize.DATE,
      allowNull: true
    });
    await queryInterface.addColumn(DATABASE_TABLES.PET_ADDITIONAL_INFORMATION, 'deletedAt', {
      type: Sequelize.DATE,
      allowNull: true
    });
    await queryInterface.addColumn(DATABASE_TABLES.PET_ADDITIONAL_INFORMATION_OPTION, 'deletedAt', {
      type: Sequelize.DATE,
      allowNull: true
    });
    await queryInterface.addColumn(DATABASE_TABLES.PET_ADDITIONAL_INFORMATION_SELECTION, 'deletedAt', {
      type: Sequelize.DATE,
      allowNull: true
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn(DATABASE_TABLES.PET_INFORMATION_SECTION, 'deletedAt');
    await queryInterface.removeColumn(DATABASE_TABLES.PET_ADDITIONAL_INFORMATION, 'deletedAt');
    await queryInterface.removeColumn(DATABASE_TABLES.PET_ADDITIONAL_INFORMATION_OPTION, 'deletedAt');
    await queryInterface.removeColumn(DATABASE_TABLES.PET_ADDITIONAL_INFORMATION_SELECTION, 'deletedAt');
  }
};
