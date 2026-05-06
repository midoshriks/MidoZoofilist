'use strict';

const { DATABASE_TABLES } = require("../../constants/model-names.constant");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn(DATABASE_TABLES.USER_ACCOUNT, 'socialProvider', {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn(DATABASE_TABLES.USER_ACCOUNT, 'socialToken', {
      type: Sequelize.STRING(1200),
      allowNull: true,
    });
    await queryInterface.addColumn(DATABASE_TABLES.USER_ACCOUNT, 'socialId', {
      type: Sequelize.STRING,
      allowNull: true,
      unique: true
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn(DATABASE_TABLES.USER_ACCOUNT, 'socialProvider');
    await queryInterface.removeColumn(DATABASE_TABLES.USER_ACCOUNT, 'socialToken');
    await queryInterface.removeColumn(DATABASE_TABLES.USER_ACCOUNT, 'socialId');

  }
};
