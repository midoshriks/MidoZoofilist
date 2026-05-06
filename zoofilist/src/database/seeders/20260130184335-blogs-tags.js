'use strict';

const { DATABASE_TABLES } = require('../../constants/model-names.constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Relationship Blogs to Tags 
    await queryInterface.bulkInsert(DATABASE_TABLES.FRONT.BLOG_TAG, [
      // Tags for Blogs one
      {       
        blogId: 1,
        tagId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 1,
        tagId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 1,
        tagId: 3,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 1,
        tagId: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 1,
        tagId: 5,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 1,
        tagId: 6,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Tags for Blogs two

      {       
        blogId: 2,
        tagId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
       {       
        blogId: 2,
        tagId: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 2,
        tagId: 7,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 2,
        tagId: 8,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 2,
        tagId: 9,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 2,
        tagId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // Tags for Blogs there
      {       
        blogId: 3,
        tagId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 3,
        tagId: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 3,
        tagId: 10,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 3,
        tagId: 11,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 3,
        tagId: 3,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // Tags for Blogs four
      {       
        blogId: 4,
        tagId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 4,
        tagId: 12,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 4,
        tagId: 13,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 4,
        tagId: 14,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 4,
        tagId: 15,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 4,
        tagId: 16,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // Tags for Blogs five
      {       
        blogId: 5,
        tagId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 5,
        tagId: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 5,
        tagId: 17,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 5,
        tagId: 18,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 5,
        tagId: 3,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {       
        blogId: 5,
        tagId: 19,
        createdAt: new Date(),
        updatedAt: new Date()
      }

    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(DATABASE_TABLES.FRONT.BLOG_TAG, null, {});
  }
};
