const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const TagsBlogsModel = require('../crud.service')(DATABASE_MODELS.FRONT.TAG);

const { Op } = require('sequelize');


module.exports = {
    findAllTagsBlogs: async () => {
        const tagsblogs = await TagsBlogsModel.findAll()
        return tagsblogs;
    },
    store: async (data, transaction) => {
        const tagsblogs = await TagsBlogsModel.create(data, transaction);
        return tagsblogs;
    },
    findByPk: async (tagId) => {
        return await TagsBlogsModel.findByPk(tagId);
    },
    update: async (tagId, data) => {
        const tagsblogs = await TagsBlogsModel.findOne(tagId);
        if (!tagsblogs) throw new Error('tags blogs not found');
        return await tagsblogs.update(data);
    },
    destroy: async (tagId) => {
        await TagsBlogsModel.destroy({ id: tagId });
    },

}

