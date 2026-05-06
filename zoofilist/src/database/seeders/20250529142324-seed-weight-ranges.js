'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const weightRanges = [
      {
        petTypeId: 1, // adjust according to your PetType IDs
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/weight-ranges/pngtree-pink-cute-cat-icon-animal-png-yuri-png-image_5230763.png?updatedAt=1748745370365',
        from: 0,
        to: 10,
        title: 'Small',
        isAvailable: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        petTypeId: 1,
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/weight-ranges/pngtree-pink-cute-cat-icon-animal-png-yuri-png-image_5230763.png?updatedAt=1748745370365',
        from: 10,
        to: 25,
        title: 'Medium',
        isAvailable: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        petTypeId: 1,
        image: 'https://ik.imagekit.io/nijuxhsnp/pets/weight-ranges/pngtree-pink-cute-cat-icon-animal-png-yuri-png-image_5230763.png?updatedAt=1748745370365',
        from: 25,
        to: 100,
        title: 'Large',
        isAvailable: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('weight_ranges', weightRanges, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('weight_ranges', null, {});
  }
};
