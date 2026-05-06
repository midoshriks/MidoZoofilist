'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.BANNER, 'isPublic', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });

    await queryInterface.removeColumn(DATABASE_TABLES.ZIP_CODE, 'isPublic');

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.BANNER, 'isPublic');
  }
};
