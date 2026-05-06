const express = require('express');
const { adminResponse } = require('../../utils/response');
const adminMiddleware = require('../../middlewares/admin.middleware');
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const PetTypeModel = require('../../../src/services/crud.service')(
    DATABASE_MODELS.PET_TYPE
);
const BannerModel = require('../../../src/services/crud.service')(
    DATABASE_MODELS.BANNER
);
const VaccineModel = require('../../../src/services/crud.service')(
    DATABASE_MODELS.VACCINE
);
const ServicesModel = require('../../../src/services/crud.service')(
    DATABASE_MODELS.SERVICE
);





const { Sequelize } = require('sequelize');
const { json } = require('stream/consumers');

const MODEL_NAME = 'admin';
// const TITLE = 'Dashboard'

module.exports = {
    index: async (req, res, next) => {
        if (!req.session.user) {
            return res.redirect('/login');
        }
        const userData = req.session.user;

        // Simple statistics
        const countPetType = await PetTypeModel.count();
        const countBanners = await BannerModel.count();
        const countVaccins = await VaccineModel.count();
        const countServices = await ServicesModel.count();




        return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`,
            {
                title: 'Dashboard',
                user: userData,
                countPetType,
                countBanners,
                countVaccins,
                countServices,
            }
        );
    }

}   