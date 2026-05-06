'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('services', [
      // Root Categories
      {
        id: 1,
        title: 'Grooming',
        servicePath: 'root/1',
      },
      {
        id: 2,
        title: 'Training',
        servicePath: 'root/2',
      },


    ], {});
    await queryInterface.bulkInsert('services', [
      // Grooming Subcategories
      {
        id: 3,
        title: 'Small Dog Grooming',
        parentId: 1,
        isLastLevel: true,
        servicePath: 'root/1/3',
      },
      {
        id: 4,
        title: 'Large Dog Grooming',
        parentId: 1,
        isLastLevel: true,
        servicePath: 'root/1/4',
      },
      // Training Subcategories
      {
        id: 5,
        title: 'Puppy Training',
        parentId: 2,
        isLastLevel: true,
        servicePath: 'root/2/5',
      },
      {
        id: 6,
        title: 'Advanced Training',
        parentId: 2,
        isLastLevel: true,
        servicePath: 'root/2/6',
      }

    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('services', null, {});
  }
};
