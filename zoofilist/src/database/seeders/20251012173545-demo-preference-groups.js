'use strict';

const { DATABASE_TABLES } = require("../../constants/model-names.constant");

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(DATABASE_TABLES.PREFERENCE_GROUP, [
      {
        id: 1,
        sectionId: 1,
        preferenceId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        sectionId: 2,
        preferenceId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(DATABASE_TABLES.PREFERENCE_GROUP, null, {});
  }
};
