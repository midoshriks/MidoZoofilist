'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn(DATABASE_TABLES.ADDRESS_BOOK, 'userId', 'addressAbleId');
    
    await queryInterface.addColumn(DATABASE_TABLES.ADDRESS_BOOK, 'userId', {
      type: Sequelize.INTEGER,
      references: {
        model: DATABASE_TABLES.USER_ACCOUNT,
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.ADDRESS_BOOK, 'userId');

    await queryInterface.renameColumn(DATABASE_TABLES.ADDRESS_BOOK, 'addressAbleId', 'userId');
  }
};
