'use strict';
const { DATABASE_TABLES } = require("../../constants/model-names.constant");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(DATABASE_TABLES.FRONT.TAG, [
      {
        id: 1,
        title: 'Pets',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        title: 'Health',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 3,
        title: 'Wellness',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 4,
        title: 'Care',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 5,
        title: 'Resolutions',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 6,
        title: 'Lifestyle',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 7,
        title: 'Safety',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 8,
        title: 'Winter',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 9,
        title: 'Cold weather',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 10,
        title: 'Veterinary',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 11,
        title: 'Preventive',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 12,
        title: 'Homemade',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 13,
        title: 'Treats',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 14,
        title: 'Nutrition',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 15,
        title: 'Dog',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 16,
        title: 'Cat',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 17,
        title: 'Bonding',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 18,
        title: 'Training',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 19,
        title: 'Companionship',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(DATABASE_TABLES.FRONT.TAG, null, {});
  }
};
