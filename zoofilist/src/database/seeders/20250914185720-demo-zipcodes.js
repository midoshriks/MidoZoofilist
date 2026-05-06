'use strict';

const { DATABASE_TABLES } = require("../../constants/model-names.constant");

const now = new Date();

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(DATABASE_TABLES.ZIP_CODE, [
      {
        id: 1,
        bannerId: 1,
        zipCode: '12345',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 2,
        bannerId: 2, // Public banner
        zipCode: '12345',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 3,
        bannerId: 3,
        zipCode: null, // Public banner for all zip codes
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(DATABASE_TABLES.ZIP_CODE, null, {});
  }
};
