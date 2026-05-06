'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('insurances', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      pspId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'psp_accounts', key: 'id' },
        onDelete: 'CASCADE'
      },
      providerName: { type: Sequelize.STRING, allowNull: false },
      insuranceRefNumber: { type: Sequelize.STRING, allowNull: false },
      startDate: { type: Sequelize.DATE, allowNull: false },
      expirationDate: { type: Sequelize.DATE, allowNull: false },
      insuranceTypeId: {
        type: Sequelize.INTEGER,
        references: { model: 'insurance_types', key: 'id' },
        onDelete: 'SET NULL'
      },
      documentPath: {
        type: Sequelize.INTEGER
      },
      status: {
        type: Sequelize.ENUM('pending', 'verified', 'rejected'),
        defaultValue: 'pending',
        allowNull: false
      },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('insurances');
  }
};