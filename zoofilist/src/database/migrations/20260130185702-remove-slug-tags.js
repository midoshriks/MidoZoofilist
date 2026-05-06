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
    await queryInterface.removeColumn(DATABASE_TABLES.FRONT.TAG, 'slug');
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here, if necessary.
     *
     * Example:
     * await queryInterface.addColumn(DATABASE_TABLES.FRONT.TAG, 'slug', {
     *   type: Sequelize.STRING,
     *   allowNull: true,
     * });
     */
  }
};
