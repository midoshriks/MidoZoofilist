'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
async up(queryInterface, Sequelize) {
      await queryInterface.addColumn(DATABASE_TABLES.PSP_PREFERENCE, 'sectionId', {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: DATABASE_TABLES.PSP_PREFERENCE_SECTION, // Table name (usually pluralized by Sequelize)
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      });
    },
  
    async down(queryInterface, Sequelize) {
      await queryInterface.removeColumn(DATABASE_TABLES.PSP_PREFERENCE, 'sectionId');
    }
};
