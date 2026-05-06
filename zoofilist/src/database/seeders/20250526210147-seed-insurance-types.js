'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Step 1: Insert into insurance_types
    const types = [
      {
        id: 1,
        icon: 'https://ik.imagekit.io/nijuxhsnp/admin/insurance_types/pet_care_insurance.jpeg?updatedAt=1748293170420',
        title: 'General Insurance',
        subtitle: 'Covers general risks',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        icon: 'https://ik.imagekit.io/nijuxhsnp/admin/insurance_types/pet_care_insurance.jpeg?updatedAt=1748293170420',
        title: 'Liability Insurance',
        subtitle: 'Covers third-party claims',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];

    await queryInterface.bulkInsert('insurance_types', types);

    // Step 2: Insert English translations only
    const translations = [
      {
        insuranceTypeId: 1,
        languageCode: 'en',
        title: 'General Insurance',
        subtitle: 'Covers general risks',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        insuranceTypeId: 2,
        languageCode: 'en',
        title: 'Liability Insurance',
        subtitle: 'Covers third-party claims',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];

    await queryInterface.bulkInsert('insurance_type_translations', translations);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('insurance_type_translations', { languageCode: 'en' });
    await queryInterface.bulkDelete('insurance_types', {
      id: { [Sequelize.Op.in]: [1, 2] }
    });
  }
};
