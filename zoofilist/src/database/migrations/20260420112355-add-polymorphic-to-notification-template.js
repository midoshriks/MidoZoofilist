'use strict';
const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'notificationAbleId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      comment: 'ID of the associated model (e.g., user ID, booking ID)',
      before: 'createdAt' // Place the column before createdAt for better organization
    });
    await queryInterface.addColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'notificationAbleType', {
      type: Sequelize.STRING,
      allowNull: true,
      comment: 'Type of the associated model (e.g., User, Booking)',
      before: 'createdAt' // Place the column before createdAt for better organization
    });
    await queryInterface.addIndex(DATABASE_TABLES.NOTIFICATION_TEMPLATE, ['notificationAbleId', 'notificationAbleType'], {
      name: 'idx_notification_template_polymorphic'
    });

    await queryInterface.addColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'isPublic', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      comment: 'Indicates if the template is public (not tied to a specific model)',
      before: 'createdAt' // Place the column before createdAt for better organization
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeIndex(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'idx_notification_template_polymorphic');
    await queryInterface.removeColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'notificationAbleId');
    await queryInterface.removeColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'notificationAbleType');
    await queryInterface.removeColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'isPublic');
  }
};
