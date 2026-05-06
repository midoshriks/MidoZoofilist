'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(DATABASE_TABLES.ADDITIONAL_SERVICES_PSP_PERCENTAGE, {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      additionalRateId: {
        type: Sequelize.INTEGER,
        references: {
          model: DATABASE_TABLES.ADDITIONAL_RATE,
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      rateServiceId: {
        type: Sequelize.INTEGER,
        references: {
          model: DATABASE_TABLES.ADDITIONAL_RATE_SERVICE,
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      pspId: {
        type: Sequelize.INTEGER,
        references: {
          model: DATABASE_TABLES.PSP_ACCOUNT,
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      percentage: {
        type: Sequelize.FLOAT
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
    await queryInterface.dropTable(DATABASE_TABLES.ADDITIONAL_SERVICES_PSP_PERCENTAGE);
  }
};