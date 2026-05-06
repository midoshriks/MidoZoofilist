'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('breeds', [
      // Dog Breeds (Assuming petTypeId = 1)
      {
        name: 'Labrador Retriever',
        petTypeId: 1,
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/breeds/38129.png?updatedAt=1748745124118',
        description: 'Friendly and outgoing.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'German Shepherd',
        petTypeId: 1,
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/breeds/38129.png?updatedAt=1748745124118',
        description: 'Intelligent and protective.',
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // Cat Breeds (Assuming petTypeId = 2)
      {
        name: 'Persian',
        petTypeId: 2,
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/breeds/38129.png?updatedAt=1748745124118',
        description: 'Calm and affectionate.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Siamese',
        petTypeId: 2,
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/breeds/38129.png?updatedAt=1748745124118',
        description: 'Vocal and social.',
        createdAt: new Date(),
        updatedAt: new Date()
      }

      // Add more breeds and types as needed
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Breeds', null, {});
  }
};
