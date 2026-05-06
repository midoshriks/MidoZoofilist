// seeders/XXXXXX-pet-additional-information.js
'use strict';

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('pet_additional_informations', [
      {
        id: 1,
        petTypeId: 1, // Dog
        sectionId: 1, // Basic Information
        title: 'Breed',
        subtitle: 'What breed is your dog?',
        isMandatory: true,
        hasOptions: true,
        isSingleSelection: true,
        inputFieldType: 'dropdown',
        createdAt: new Date()
      },
      {
        id: 2,
        petTypeId: 1, // Dog
        sectionId: 1, // Basic Information
        title: 'Weight',
        subtitle: 'Current weight in kg',
        isMandatory: false,
        hasOptions: false,
        inputFieldType: 'number',
        createdAt: new Date()
      },
      {
        id: 3,
        petTypeId: 2, // Cat
        sectionId: 3, // Behavior
        title: 'Litter Box Habits',
        subtitle: 'How often does your cat use the litter box?',
        isMandatory: false,
        hasOptions: true,
        isSingleSelection: false,
        inputFieldType: 'radio',
        createdAt: new Date()
      },
      {
        id: 4,
        petTypeId: 2,
        sectionId: 4,
        title: 'Vaccinated',
        subtitle: 'Is the pet vaccinated?',
        textViewPlaceholder: null,
        icon: 'vaccine_icon.png',
        isMandatory: true,
        hasOptions: true,
        isSingleSelection: true,
        inputFieldType: 'radio',
        createdAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('pet_additional_informations', null, {});
  }
};