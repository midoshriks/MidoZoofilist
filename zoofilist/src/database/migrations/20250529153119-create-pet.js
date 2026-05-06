'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('pets', {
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
          model: DATABASE_TABLES.USER_ACCOUNT, // Table name (usually pluralized by Sequelize)
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      petTypeId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'pet_types', // Table name (usually pluralized by Sequelize)
          key: 'id'
        },
        onUpdate: 'SET NULL',
        onDelete: 'SET NULL'
      },
      petName: {
        type: Sequelize.STRING
      },
      weightRangeId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'weight_ranges', // Table name (usually pluralized by Sequelize)
          key: 'id'
        },
        onUpdate: 'SET NULL',
        onDelete: 'SET NULL'
      },
      gender: {
        type: Sequelize.ENUM('male', 'female'),
      },
      birthDate: {
        type: Sequelize.DATE
      },
      aboutPet: {
        type: Sequelize.TEXT
      },
      profileStatus: {
        type: Sequelize.ENUM('complete', 'incomplete', 'missingOptionalData'),
        defaultValue: "incomplete"
      },
      numberOfViews: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      adoptionDate: {
        type: Sequelize.DATE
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
    await queryInterface.dropTable('pets');
  }
};