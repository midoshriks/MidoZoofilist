'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */
    await queryInterface.bulkInsert(DATABASE_TABLES.SUPPORTED_LANGUAGE, [
      {
        id: 1,
        languageCode: 'en',
        languageName: 'English',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        languageCode: 'es',
        languageName: 'Spanish',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 3,
        languageCode: 'fr',
        languageName: 'French',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
