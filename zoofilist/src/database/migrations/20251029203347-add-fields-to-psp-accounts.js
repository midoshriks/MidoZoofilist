'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.PSP_ACCOUNT, 'preferencesStatus', {
      type: Sequelize.ENUM('pending', 'inProgress', 'completed'),
      defaultValue: 'pending'
    });
    await queryInterface.addColumn(DATABASE_TABLES.PSP_ACCOUNT, 'setDefaultAddress', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });
    await queryInterface.addColumn(DATABASE_TABLES.PSP_ACCOUNT, 'quizStatus', {
      type: Sequelize.ENUM('pending', 'failed', 'pass'),
      defaultValue: 'pending'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.PSP_ACCOUNT, 'preferencesStatus');
    await queryInterface.removeColumn(DATABASE_TABLES.PSP_ACCOUNT, 'setDefaultAddress');
    await queryInterface.removeColumn(DATABASE_TABLES.PSP_ACCOUNT, 'quizStatus');
  }
};
