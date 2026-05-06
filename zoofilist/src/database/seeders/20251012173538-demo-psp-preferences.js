'use strict';

const { DATABASE_TABLES } = require("../../constants/model-names.constant");

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(DATABASE_TABLES.PSP_PREFERENCE, [
      {
        id: 1,
        title: 'Preferred Pet Size',
        subtitle: 'What pet sizes do you accept?',
        icon: 'size.png',
        isMandatory: true,
        hasOptions: true,
        isSingleSelection: false,
        inputFieldType: 'checkbox',
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        title: 'Indoor or Outdoor',
        subtitle: 'Do you provide indoor or outdoor services?',
        icon: 'place.png',
        isMandatory: true,
        hasOptions: true,
        isSingleSelection: true,
        inputFieldType: 'radio',
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(DATABASE_TABLES.PSP_PREFERENCE, null, {});
  }
};
