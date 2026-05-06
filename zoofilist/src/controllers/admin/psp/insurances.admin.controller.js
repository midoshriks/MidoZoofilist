const createError = require('http-errors');
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');

const InsurancesService = require('../../../services/psp/insurances.service');
const insurancesService = require('../../../services/psp/insurances.service');
const UserAcoountsModel = require('../../../../src/services/crud.service')('UserAccount');



// const { Sequelize } = require('sequelize');
// const { json } = require('stream/consumers');

const MODEL_NAME = 'admin/psp/insurances';
const TITLE = 'Insurance'

module.exports = {
    async index(req, res, next) {
        try {
            const insurances = await InsurancesService.findAllInsurances();
            // return res.json({ insurances });

            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'Insurances',
                plural: 'Insurance',
                singular: 'Insurance',
                insurances,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },

    async infoUser(req, res, next) {
        try {
            // const insurances = await InsurancesService.findByPk(req.params.userId);
            // return res.json({ insurances });

            const insuranceuser = await UserAcoountsModel.findAll(
            null,               // relations
            null,               // order
            null,               // limit    
            { id: req.params.userId }, // whereData
            );

            // const insuranceuser = await UserAcoountsModel.findOne(
            //     { id: req.params.userId },
            //     // [{ as: 'psp' }],

            // );

            if (!insuranceuser) {
                return next(createError(404, 'User not found'));
            }


            // return res.json({ insuranceuser });

            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/infoUser.ejs`, {
                title: 'Profile User',
                subtitle: 'Profile User',
                plural: 'Profile User',
                singular: 'Profile User',
                insuranceuser,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },


    async update(req, res, next) {
        try {
            
            const insurances = await insurancesService.findByPk(req.params.insuranceId);
            if (!insurances) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'insurance not found');

            await insurances.update({ status: req.body.status });

            req.flash('success', req.t("insurance status.updated"));
            return res.redirect(route('admin.psp.insurances.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.insurances.index'));
        }
    },

}