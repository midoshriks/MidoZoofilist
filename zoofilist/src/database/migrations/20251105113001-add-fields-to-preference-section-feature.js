'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn(DATABASE_TABLES.PSP_PREFERENCE_SECTION, 'isActive', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });
    await queryInterface.addColumn(DATABASE_TABLES.PSP_PREFERENCE, 'groupId', {
      type: Sequelize.INTEGER,
      defaultValue: null
    });
    await queryInterface.addColumn(DATABASE_TABLES.PREFERENCE_GROUP, 'serviceId', {
      type: Sequelize.INTEGER,
      references: {
        model: DATABASE_TABLES.SERVICE,
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn(DATABASE_TABLES.PSP_PREFERENCE_SECTION, 'isActive');
    await queryInterface.removeColumn(DATABASE_TABLES.PSP_PREFERENCE, 'groupId');
    await queryInterface.removeColumn(DATABASE_TABLES.PREFERENCE_GROUP, 'serviceId');
  }
};
