'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.BANNER, 'minVersionIos', {
      type: Sequelize.STRING,
      allowNull: true
    });
    await queryInterface.addColumn(DATABASE_TABLES.BANNER, 'minVersionAndroid', {
      type: Sequelize.STRING,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.BANNER, 'minVersionIos');
    await queryInterface.removeColumn(DATABASE_TABLES.BANNER, 'minVersionAndroid');
  }
};
