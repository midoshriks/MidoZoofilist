const createError = require('http-errors');
const { Op } = require('sequelize');
const { sequelize } = require('../../models');
const { DATABASE_MODELS } = require('../../constants/model-names.constant');

const BlogsModel = require('../crud.service')(DATABASE_MODELS.FRONT.BLOG);
const BlogCategoryModel = require('../crud.service')(DATABASE_MODELS.FRONT.BLOG_CATEGORY);
const BlogTagModel = require('../crud.service')(DATABASE_MODELS.FRONT.BLOG_TAG);
const CategoryModel = require('../crud.service')(DATABASE_MODELS.FRONT.CATEGORY);
const TagModel = require('../crud.service')(DATABASE_MODELS.FRONT.TAG);

module.exports = {

    /* ===================== LIST ===================== */
    async findAllDAshboardBlogs() {
        return await BlogsModel.findAll(
            [
                {
                    model: DATABASE_MODELS.FRONT.CATEGORY,
                    as: 'categories',
                },
                {
                    model: DATABASE_MODELS.FRONT.TAG,
                    as: 'tags',
                },
            ],
            [['createdAt', 'DESC']],
        );
    },

    async findAllBlogs() {
        return await BlogsModel.findAll(
            [
                {
                    model: DATABASE_MODELS.FRONT.CATEGORY,
                    as: 'categories',
                },
                {
                    model: DATABASE_MODELS.FRONT.TAG,
                    as: 'tags',
                },
            ],
            [['publishedAt', 'DESC']],
            null,
            { isPublished: true }
        );
    },

    /* ===================== FIND BLOGS BY TAG ===================== */

    async findBlogsByTagId(tagId) {
        return await BlogsModel.findAll(
            [
                {
                    model: DATABASE_MODELS.FRONT.TAG,
                    as: 'tags',
                    where: { id: tagId },
                    required: true,
                    // through: { attributes: [] }
                },
                {
                    model: DATABASE_MODELS.FRONT.CATEGORY,
                    as: 'categories'
                }
            ],
            [['publishedAt', 'DESC']],
            null,
            { isPublished: true }
        );
    },



    /* ===================== FIND ===================== */
    async findByPk(blogId) {
        return await BlogsModel.findByPk(blogId, [
            {
                model: DATABASE_MODELS.FRONT.CATEGORY,
                as: 'categories',
            },
            {
                model: DATABASE_MODELS.FRONT.TAG,
                as: 'tags',
            },
        ]
        );
    },

    /* ===================== CREATE DATA ===================== */
    async getCreateData() {
        const [categories, tags] = await Promise.all([
            CategoryModel.findAll(),
            TagModel.findAll()
        ]);

        return { categories, tags };
    },


    /* ===================== CREATE ===================== */
    store: async (data, transaction) => {
        const blogs = await BlogsModel.create(data, transaction);
        return blogs;
    },

    /* ===================== CREATE DATA ===================== */
    async getEditData() {
        const [categories, tags] = await Promise.all([
            CategoryModel.findAll(),
            TagModel.findAll()
        ]);

        return { categories, tags };
    },

    /* ===================== UPDATE ===================== */
    async updateBlog(blogId, data) {
        const blogs = await BlogsModel.findOne(blogId);
        if (!blogs) throw new Error('blog not found');
        return await blogs.update(data);
    },

    /* ===================== DELETE ===================== */
    async destroy(blogId) {
        await BlogsModel.destroy({ id: blogId });
    },
};



