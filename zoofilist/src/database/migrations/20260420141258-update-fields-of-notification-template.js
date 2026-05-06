'use strict';
const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.renameColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'subject', 'name');
    await queryInterface.changeColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'name', {
      type: Sequelize.STRING,
      allowNull: true,
      comment: 'Name of the notification template (e.g., "User Signup Email Template")'
    });


    await queryInterface.addColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE_VERSION, 'subject', {
      type: Sequelize.STRING,
      allowNull: true,
      comment: 'Subject of the notification template version (e.g., "Welcome Email")'
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.renameColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'name', 'subject');
    await queryInterface.changeColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE, 'subject', {
      type: Sequelize.STRING,
      allowNull: false,
      comment: 'Subject line for email/push notifications'
    });

    await queryInterface.removeColumn(DATABASE_TABLES.NOTIFICATION_TEMPLATE_VERSION, 'subject');
  }
};
