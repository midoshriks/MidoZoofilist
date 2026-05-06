'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    await queryInterface.addColumn(DATABASE_TABLES.USER_DEVICE, 'deviceAbleId', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });

    await queryInterface.renameColumn(DATABASE_TABLES.USER_DEVICE, 'app', 'deviceAbleType');    
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.USER_DEVICE, 'deviceAbleId');
    await queryInterface.renameColumn(DATABASE_TABLES.USER_DEVICE, 'deviceAbleType', 'app');
  }
};
