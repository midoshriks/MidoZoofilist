'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('pet_types', [
      {
        id: 1,
        name: 'Dog',
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/types/istockphoto-655304676-612x612.jpg?updatedAt=1748744864312',
        isAvailable: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        name: 'Cat',
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/types/istockphoto-655304676-612x612.jpg?updatedAt=1748744864312',
        isAvailable: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 3,
        name: 'Bird',
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/types/istockphoto-655304676-612x612.jpg?updatedAt=1748744864312',
        isAvailable: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);

    await queryInterface.bulkInsert('pet_type_translations', [
      {
        petTypeId: 1,
        languageCode: 'en',
        name: 'Dog',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        petTypeId: 2,
        languageCode: 'en',
        name: 'Cat',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('pet_types', null, {});
  }
};
