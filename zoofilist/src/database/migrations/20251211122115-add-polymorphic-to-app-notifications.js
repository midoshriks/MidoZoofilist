'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {


    await queryInterface.renameColumn(DATABASE_TABLES.APP_NOTIFICATION, 'userId', 'notificationAbleId');

    await queryInterface.addColumn(DATABASE_TABLES.APP_NOTIFICATION, 'userId', {
      type: Sequelize.INTEGER,
      references: {
        model: DATABASE_TABLES.USER_ACCOUNT,
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      allowNull: true,
    });
    
    await queryInterface.renameColumn(DATABASE_TABLES.APP_NOTIFICATION, 'app', 'notificationAbleType');

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.APP_NOTIFICATION, 'notificationAbleId');
    await queryInterface.renameColumn(DATABASE_TABLES.APP_NOTIFICATION, 'notificationAbleType', 'app');    
  }
};
