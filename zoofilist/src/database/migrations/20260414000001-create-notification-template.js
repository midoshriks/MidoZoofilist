'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(DATABASE_TABLES.NOTIFICATION_TEMPLATE, {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      eventKey: {
        type: Sequelize.STRING,
        allowNull: false,
        comment: 'Unique identifier for the event type'
      },
      channel: {
        type: Sequelize.ENUM('email', 'sms', 'push', 'in_app'),
        allowNull: false,
        comment: 'Communication channel'
      },
      languageCode: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'en',
        comment: 'Language code'
      },
      subject: {
        type: Sequelize.STRING,
        allowNull: true,
        comment: 'Subject line for email/push'
      },
      currentVersionId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Reference to active version'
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

    // Add unique index
    await queryInterface.addIndex(DATABASE_TABLES.NOTIFICATION_TEMPLATE, ['eventKey', 'channel', 'languageCode'], {
      unique: true,
      name: 'unique_template_key'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(DATABASE_TABLES.NOTIFICATION_TEMPLATE);
  }
};
