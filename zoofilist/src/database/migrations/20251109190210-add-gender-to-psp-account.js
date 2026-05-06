'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
      await queryInterface.addColumn(DATABASE_TABLES.PSP_ACCOUNT, 'gender', {
        type: Sequelize.ENUM('male', 'female', 'pns'),
        allowNull: true,
        defaultValue: 'pns'
      });
    },
  
    async down(queryInterface, Sequelize) {
      await queryInterface.removeColumn(DATABASE_TABLES.PSP_ACCOUNT, 'gender');
    }
};
