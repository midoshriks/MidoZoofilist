'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('psp_accounts', 'birthDate', {
      type: Sequelize.DATE,
      allowNull: true,
    });
    await queryInterface.changeColumn('psp_accounts', 'firstName', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.changeColumn('psp_accounts', 'lastName', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.changeColumn('psp_profile_questions', 'questionText', {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn('psp_profile_questions', 'inputFieldType', {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn('psp_profile_options', 'optionText', {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    // Add revert logic here if needed
  },
};
