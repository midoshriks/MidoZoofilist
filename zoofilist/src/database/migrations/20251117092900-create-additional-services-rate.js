'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(DATABASE_TABLES.ADDITIONAL_RATE_SERVICE, {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      serviceId: {
        type: Sequelize.INTEGER,
        references: {
          model: DATABASE_TABLES.SERVICE,
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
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
      subtitle: {
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.STRING
      },
      unit: {
        type: Sequelize.ENUM('hour', 'day', 'service', 'item', 'kg', 'km', 'session', 'week', 'other'),
        defaultValue: 'hour'
      },
      defaultValue: {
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

    // Add a unique composite index
    await queryInterface.addIndex(DATABASE_TABLES.ADDITIONAL_RATE_SERVICE, ['serviceId', 'additionalRateId'], {
      unique: true,
      name: 'unique_service_additionalRate'
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(DATABASE_TABLES.ADDITIONAL_RATE_SERVICE);
  }
};