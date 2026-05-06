const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const CategoriesBlogsModel = require('../crud.service')(DATABASE_MODELS.FRONT.CATEGORY);

const { Op } = require('sequelize');


module.exports = {
    findAllCategoriesBlogs: async () => {
        const categoriesblogs = await CategoriesBlogsModel.findAll()
        return categoriesblogs;
    },
    store: async (data, transaction) => {
        const categoriesblogs = await CategoriesBlogsModel.create(data, transaction);
        return categoriesblogs;
    },
    findByPk: async (categotyId) => {
        return await CategoriesBlogsModel.findByPk(categotyId);
    },
    update: async (categotyId, data) => {
        const categoriesblogs = await CategoriesBlogsModel.findOne(categotyId);
        if (!categoriesblogs) throw new Error('categories blogs not found');
        return await categoriesblogs.update(data);
    },
    destroy: async (categotyId) => {
        await CategoriesBlogsModel.destroy({ id: categotyId });
    },

}

