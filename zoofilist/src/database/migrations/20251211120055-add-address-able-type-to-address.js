'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn(DATABASE_TABLES.ADDRESS_BOOK, 'app', 'addressAbleType');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn(DATABASE_TABLES.ADDRESS_BOOK, 'addressAbleType', 'app');
  }
};
