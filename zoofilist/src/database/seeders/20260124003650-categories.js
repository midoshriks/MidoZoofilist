'use strict';
const { DATABASE_TABLES } = require("../../constants/model-names.constant");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(DATABASE_TABLES.FRONT.CATEGORY, [
      {
        // id: 1,
        title: 'Dogs',
        slug: 'Slug Dogs',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // id: 2,
        title: 'Pet Care',
        slug: 'Slug Pet Care',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // id: 3,
        title: 'Cats',
        slug: 'Slug Cats',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // id: 4,
        title: 'Modern Lab',
        slug: 'Slug Modern Lab',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // id: 5,
        title: 'Expert Vet',
        slug: 'Slug Expert Vet',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // id: 6,
        title: 'Grooming',
        slug: 'Slug Grooming',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // id: 7,
        title: 'Caring',
        slug: 'Slug Caring',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // id: 8,
        title: 'Tags',
        slug: 'Slug Tags',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // id: 9,
        title: 'Categoty Seeder',
        slug: 'Slug Categoty Seeder',
        createdAt: new Date(),
        updatedAt: new Date()
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(DATABASE_TABLES.FRONT.CATEGORY, null, {});
  }
};
