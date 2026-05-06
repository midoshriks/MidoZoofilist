'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.PSP_ACCOUNT, 'loginStatus', {
      type: Sequelize.ENUM('loggedIn', 'loggedOut', 'suspended'),
      defaultValue: 'loggedOut',
      allowNull: null
    });

    await queryInterface.addColumn(DATABASE_TABLES.PET_OWNER_ACCOUNTS, 'loginStatus', {
      type: Sequelize.ENUM('loggedIn', 'loggedOut', 'suspended'),
      allowNull: null
    });
  },

  async down(queryInterface, Sequelize) {
    // Remove columns first
    await queryInterface.removeColumn(DATABASE_TABLES.PSP_ACCOUNT, 'loginStatus');
    await queryInterface.removeColumn(DATABASE_TABLES.PET_OWNER_ACCOUNTS, 'loginStatus');
  }
};
