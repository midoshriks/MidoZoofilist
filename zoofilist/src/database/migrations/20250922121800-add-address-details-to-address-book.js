'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
   async up(queryInterface, Sequelize) {
      await queryInterface.addColumn(DATABASE_TABLES.ADDRESS_BOOK, 'addressDetails', {
        type: Sequelize.TEXT,
        allowNull: true
      });
    },
  
    async down(queryInterface, Sequelize) {
      await queryInterface.removeColumn(DATABASE_TABLES.ADDRESS_BOOK, 'addressDetails');
    }
};
