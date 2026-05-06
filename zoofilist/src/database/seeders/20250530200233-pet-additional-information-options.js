// seeders/XXXXXX-pet-additional-information-options.js
'use strict';

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('pet_additional_information_options', [
      {
        id: 1,
        infoId: 1, // Breed field
        title: 'Labrador Retriever',
        isNeedDescription: false,
        createdAt: new Date()
      },
      {
        id: 2,
        infoId: 1, // Breed field
        title: 'German Shepherd',
        isNeedDescription: false,
        createdAt: new Date()
      },
      {
        id: 3,
        infoId: 3, // Litter Box Habits
        title: 'Once daily',
        isNeedDescription: true,
        descriptionLabel: 'Any notes about litter box usage?',
        createdAt: new Date()
      },
      {
        id: 4,
        infoId: 4,
        title: 'Yes',
        subtitle: null,
        textViewPlaceholder: null,
        descriptionLabel: null,
        icon: null,
        isNeedDescription: false,
        createdAt: new Date()
      },
      {
        id: 5,
        infoId: 4,
        title: 'No',
        subtitle: null,
        textViewPlaceholder: null,
        descriptionLabel: null,
        icon: null,
        isNeedDescription: false,
        createdAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('pet_additional_information_options', null, {});
  }
};