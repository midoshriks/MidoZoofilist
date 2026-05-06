'use strict';

const { DATABASE_TABLES } = require("../../constants/model-names.constant");

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn(DATABASE_TABLES.USER_ACCOUNT, 'phoneNumber', {
      type: Sequelize.STRING,
      allowNull: true
    });

    
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn(DATABASE_TABLES.USER_ACCOUNT, 'phoneNumber', {
      type: Sequelize.STRING,
      allowNull: false // rollback to NOT NULL if needed
    });

  }
};
