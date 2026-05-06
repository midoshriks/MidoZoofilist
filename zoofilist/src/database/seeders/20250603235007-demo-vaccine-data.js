'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert base vaccines
    await queryInterface.bulkInsert('vaccines', [
      {
        id: 1,
        title: 'Rabies Vaccine',
        description: 'Core rabies vaccination',
        isOther: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        title: 'Other Vaccine',
        description: 'Core rabies vaccination',
        isOther: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});

   

    // Assign vaccines to pet types
    await queryInterface.bulkInsert('vaccine_pet_types', [
      {
        vaccineId: 1,
        petTypeId: 1, // Dog
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        vaccineId: 2,
        petTypeId: 1, // Dog
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('vaccine_pet_types', null, {});
    await queryInterface.bulkDelete('vaccine_translations', null, {});
    await queryInterface.bulkDelete('vaccines', null, {});
  }
};