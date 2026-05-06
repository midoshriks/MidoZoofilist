// seeders/XXXXXX-pet-information-sections.js
'use strict';

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('pet_information_sections', [
      {
        id: 1,
        title: 'Basic Information',
        subtitle: 'Essential details about your pet',
        icon: 'https://ik.imagekit.io/nijuxhsnp/pets/sections/3047928.png?updatedAt=1748865409011'
      },
      {
        id: 2,
        title: 'Medical History',
        subtitle: 'Vaccinations and health records',
        icon: 'https://ik.imagekit.io/nijuxhsnp/pets/sections/3047928.png?updatedAt=1748865409011'
      },
      {
        id: 3,
        title: 'Behavior',
        subtitle: 'Personality traits and habits',
        icon: 'https://ik.imagekit.io/nijuxhsnp/pets/sections/3047928.png?updatedAt=1748865409011'
      },
      {
        id: 4,
        title: 'Health Information',
        subtitle: 'Details about pet\'s health',
        icon: 'https://ik.imagekit.io/nijuxhsnp/pets/sections/3047928.png?updatedAt=1748865409011'
      }
    ], {});
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('pet_information_sections', null, {});
  }
};