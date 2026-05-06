'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(DATABASE_TABLES.PSP_ACCOUNT, {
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
      icon: {
        type: Sequelize.STRING
      },
      firstName: {
        type: Sequelize.STRING
      },
      lastName: {
        type: Sequelize.STRING
      },
      birthDate: {
        type: Sequelize.DATE
      },
      status: {
        type: Sequelize.ENUM('pending', 'active', 'suspended', 'banned', "verified", "approved"),
        defaultValue: 'approved'
      },
      backgroundCheckStatus: {
        type: Sequelize.ENUM('pending', 'inReview', 'consider', 'clear'),
        defaultValue: null,
        allowNull: true,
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
    await queryInterface.dropTable(DATABASE_TABLES.PSP_ACCOUNT);
  }
};