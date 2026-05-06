'use strict';

const { DATABASE_TABLES } = require("../../constants/model-names.constant");

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(DATABASE_TABLES.PSP_PREFERENCE_SECTION, [
      {
        id: 1,
        serviceId: 1,
        title: 'Care Preferences',
        subtitle: 'Define how you care for pets',
        icon: 'care.png',
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        serviceId: 1,
        title: 'Environment Preferences',
        subtitle: 'Describe your work environment',
        icon: 'environment.png',
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(DATABASE_TABLES.PSP_PREFERENCE_SECTION, null, {});
  }
};
