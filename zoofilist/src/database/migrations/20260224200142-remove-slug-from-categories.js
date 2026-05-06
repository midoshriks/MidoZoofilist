'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.removeColumn(
      DATABASE_TABLES.FRONT.CATEGORY, // تأكد إنها بترجع 'categories'
      'slug'
    );
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.addColumn(
      DATABASE_TABLES.FRONT.CATEGORY,
      'slug',
      {
        type: Sequelize.STRING,
        allowNull: false,
      }
    );
  }
};