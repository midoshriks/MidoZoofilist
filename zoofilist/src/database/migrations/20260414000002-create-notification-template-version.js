'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(DATABASE_TABLES.NOTIFICATION_TEMPLATE_VERSION, {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      templateId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: DATABASE_TABLES.NOTIFICATION_TEMPLATE,
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        comment: 'Reference to parent template'
      },
      versionNumber: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: 'Sequential version number'
      },
      body: {
        type: Sequelize.TEXT,
        allowNull: false,
        comment: 'Notification content'
      },
      variables: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Dynamic variables'
      },
      status: {
        type: Sequelize.ENUM('pending', 'live', 'rejected', 'archived'),
        allowNull: false,
        defaultValue: 'pending',
        comment: 'Version status'
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: 'Internal notes'
      },
      approvedAt: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'Approval timestamp'
      },
      rejectedAt: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'Rejection timestamp'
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

    // Add indexes
    await queryInterface.addIndex(DATABASE_TABLES.NOTIFICATION_TEMPLATE_VERSION, ['templateId', 'status'], {
      name: 'idx_template_status'
    });

    await queryInterface.addIndex(DATABASE_TABLES.NOTIFICATION_TEMPLATE_VERSION, ['status'], {
      name: 'idx_status'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(DATABASE_TABLES.NOTIFICATION_TEMPLATE_VERSION);
  }
};
