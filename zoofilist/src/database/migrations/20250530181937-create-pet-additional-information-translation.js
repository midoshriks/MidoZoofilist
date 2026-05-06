'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('pet_additional_information_translations', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      additionalInfoId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'pet_additional_informations', // Table name (usually pluralized by Sequelize)
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      title: {
        type: Sequelize.STRING
      },
      subtitle: {
        type: Sequelize.STRING
      },
      textViewPlaceholder: {
        type: Sequelize.STRING
      },
      languageCode: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: 'supported_languages', // Table name (usually pluralized by Sequelize)
          key: 'languageCode'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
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
    await queryInterface.dropTable('pet_additional_information_translations');
  }
};