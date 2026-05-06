const createError = require('http-errors')
const bcryptjs = require('bcryptjs'); // hash password 
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const dashBannerModel = require('../crud.service')(DATABASE_MODELS.BANNER);
const zipCodeModel = require('../crud.service')(DATABASE_MODELS.ZIP_CODE);
const { Op } = require('sequelize');
const { create, store } = require('../../controllers/admin/pet/section.admin.controller');


module.exports = {
    // findAllBanners: async () => {
    //     const banners = await dashBannerModel.findAll(

    //     )
    //     return banners
    // },
    findAllBanners: async () => {
        const banners = await dashBannerModel.findAll([
            {
                model: DATABASE_MODELS.ZIP_CODE,
                as: 'zipCodes',
            }
        ])
        return banners;
    },
    store: async (data, transaction) => {
        const banner = await dashBannerModel.create(data, transaction);
        return banner;
    },

    findByPk: async (bannerId) => {
        return await dashBannerModel.findByPk(bannerId ,[
            {
                model: DATABASE_MODELS.ZIP_CODE,
                as: 'zipCodes',
            }
        ]);
    },
    update: async (bannerId, data) => {
        const banner = await dashBannerModel.findOne(bannerId);
        if (!banner) throw new Error('Banner not found');
        return await banner.update(data);
    },
    destroy: async (bannerId) => {
        // return await dashBannerModel.destroy({ id: bannerId }, null, true);
        return await dashBannerModel.destroy({ id: bannerId }); // we don't need to use individualHooks here because no need to do extra operations
    },

    zipCodestore: async ({ bannerId, zipCode, isPublic }) => {
        return await zipCodeModel.create({
            bannerId,
            zipCode,
            isPublic
        });
    },


}

