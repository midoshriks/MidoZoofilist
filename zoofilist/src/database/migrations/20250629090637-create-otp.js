'use strict';

const { DATABASE_MODELS, DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('OTPs', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      code: {
        type: Sequelize.STRING
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: DATABASE_TABLES.USER_ACCOUNT, // Table name (usually pluralized by Sequelize)
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      otpAbleType: {
        type: Sequelize.STRING
      },
      otpAbleId: {
        type: Sequelize.INTEGER
      },
      contactType: {
        type: Sequelize.ENUM('email', 'phone'),
        allowNull: false
      },
      contactValue: {
        type: Sequelize.STRING
      },
      purpose: {
        type: Sequelize.STRING
      },
      isUsed: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      expiresAt: {
        type: Sequelize.DATE
      },
      attemptsNo: {
        type: Sequelize.INTEGER
      },
      status: {
        type: Sequelize.ENUM('verified', 'unverified'),
        allowNull: false,
        defaultValue: 'unverified'
      },
      transactionType: {
        type: Sequelize.ENUM('sent', 'resent'),
        allowNull: false,
      },
      deviceId: {
        type: Sequelize.STRING,
        allowNull: true
      },
      serviceProvider: {
        type: Sequelize.STRING, // e.g., 'twilio', 'nexmo', 'sendgrid'
        allowNull: true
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
    await queryInterface.dropTable('OTPs');
  }
};