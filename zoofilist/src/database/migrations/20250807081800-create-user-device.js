'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(DATABASE_TABLES.USER_DEVICE, {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'user_accounts', // Table name (usually pluralized by Sequelize)
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      uuid: {
        type: Sequelize.STRING
      },
      deviceType: {
        type: Sequelize.ENUM('IOS', 'Android', 'Web', 'Other'),
        allowNull: false,
        defaultValue: 'Other'
      },
      deviceModel: {
        type: Sequelize.STRING
      },
      osVersion: {
        type: Sequelize.STRING
      },
      app: {
        type: Sequelize.ENUM('PSP', 'PetOwner'),
        allowNull: false
      },
      appVersion: {
        type: Sequelize.STRING
      },
      deviceToken: {
        type: Sequelize.STRING
      },
      isEmulator: {
        type: Sequelize.BOOLEAN
      },
      isRootedOrJailbroken: {
        type: Sequelize.BOOLEAN
      },
      language: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'en'
      },
      otherInformation: {
        type: Sequelize.JSON,
        allowNull: true,
        defaultValue: null
      },
      lastOpen: {
        type: Sequelize.DATE
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(DATABASE_TABLES.USER_DEVICE);
  }
};