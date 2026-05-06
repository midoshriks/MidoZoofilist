'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(DATABASE_TABLES.BANNER, {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      languageCode: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'en'
      },
      app: {
        type: Sequelize.ENUM('PSP', 'PetOwner', "Both"),
        allowNull: false
      },
      appTheme: {
        type: Sequelize.ENUM('dark', 'light', 'both'),
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('active', 'inactive', 'pending'),
        allowNull: false
      },
      backgroundType: {
        type: Sequelize.ENUM('lottie', 'image'),
        allowNull: false
      },
      backgroundFile: {
        type: Sequelize.STRING
      },
      displayScreen: {
        type: Sequelize.STRING
      },
      position: {
        type: Sequelize.INTEGER
      },
      countryCode: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'USA'
      },
      action: {
        type: Sequelize.STRING
      },
      externalLink: {
        type: Sequelize.STRING
      },
      payload: {
        type: Sequelize.JSON
      },
      minVersion: {
        type: Sequelize.STRING,
        allowNull: true
      },
      startAt: {
        type: Sequelize.DATE
      },
      endAt: {
        type: Sequelize.DATE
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
    await queryInterface.dropTable(DATABASE_TABLES.BANNER);
  }
};