'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(DATABASE_TABLES.BANNER_ANALYTICS, {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      bannerId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: DATABASE_TABLES.BANNER, // or just 'Banners' if you're not using constants
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      userId: {
        type: Sequelize.INTEGER,
      },
      app: {
        type: Sequelize.ENUM('PSP', 'PetOwner'),
        allowNull: false
      },
      eventType: {
        type: Sequelize.ENUM('impression', 'view', 'action'),
        allowNull: false
      },
      deviceType: {
        type: Sequelize.ENUM('iOS', 'android', 'website'),
        allowNull: false
      },
      extraPayload: {
        type: Sequelize.JSON
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(DATABASE_TABLES.BANNER_ANALYTICS);
  }
};