'use strict';
const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.PET_ADDITIONAL_INFORMATION_SELECTION, 'sectionId', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'pet_information_sections', // Table name (usually pluralized by Sequelize)
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.PET_ADDITIONAL_INFORMATION_SELECTION, 'sectionId');
  }
};
