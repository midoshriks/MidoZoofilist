'use strict';

const { DATABASE_TABLES } = require("../../constants/model-names.constant");

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(DATABASE_TABLES.PSP_PREFERENCE_OPTION, [
      {
        id: 1,
        preferenceId: 1,
        title: 'Small Pets',
        icon: 'small.png',
        isNeedDescription: false,
        descriptionTitle: null,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        preferenceId: 1,
        title: 'Large Pets',
        icon: 'large.png',
        isNeedDescription: false,
        descriptionTitle: null,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 3,
        preferenceId: 2,
        title: 'Indoor',
        icon: 'indoor.png',
        isNeedDescription: false,
        descriptionTitle: null,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 4,
        preferenceId: 2,
        title: 'Outdoor',
        icon: 'outdoor.png',
        isNeedDescription: false,
        descriptionTitle: null,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(DATABASE_TABLES.PSP_PREFERENCE_OPTION, null, {});
  }
};
