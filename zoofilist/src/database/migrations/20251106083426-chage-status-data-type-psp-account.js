'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn(DATABASE_TABLES.PSP_ACCOUNT, 'status', {
      type: Sequelize.ENUM('pending', 'readyToUse', 'completed', 'active', 'inactive', 'suspended'), // Change to the new type
      allowNull: true, // Optionally specify other constraints
      defaultValue: 'pending' // Set a default value if needed
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Revert the change if necessary
    await queryInterface.changeColumn(DATABASE_TABLES.PSP_ACCOUNT, 'status', {
      type: Sequelize.STRING,
      allowNull: true,
    });
  }
};
