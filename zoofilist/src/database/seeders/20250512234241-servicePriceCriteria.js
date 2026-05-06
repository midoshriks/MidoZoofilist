'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('service_price_criteria', [
      {
        serviceId: 3,
        petTypeId: 1,
        title: 'Small Cat (0 - 5 lbs)',
        subtitle: 'Lightweight and friendly cats',
        noOfHours: 1,
      },
      {
        serviceId: 3,
        petTypeId: 2,
        title: 'Medium Cat (6 - 10 lbs)',
        subtitle: 'Medium size cats',
        noOfHours: 4,
      },
      {
        serviceId: 4,
        petTypeId: 1,
        title: 'Small Dog (0 - 10 lbs)',
        subtitle: 'Small breeds like Chihuahua',
        noOfHours: 2,
      },
      {
        serviceId: 5,
        petTypeId: 2,
        title: 'Large Dog (30+ lbs)',
        subtitle: 'Larger breeds like Labrador',
        noOfHours: 3,
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('service_price_criteria', null, {});
  }
};
