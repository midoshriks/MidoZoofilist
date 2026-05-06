const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');

const InsuranceTypesService = require('../../../services/psp/insurance_types.service');
// const InsuranceModel = require('../../../../src/services/crud.service')('Insurance');




const MODEL_NAME = 'admin/psp/insurance_types';
const TITLE = 'Insurance Types'

module.exports = {
    async index(req, res, next) {
        try {
            const insurance_types = await InsuranceTypesService.findAllInsuranceTypes();
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'Insurance Types',
                plural: 'Insurance Types',
                singular: 'Insurance Type',
                insurance_types,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    async create(req, res, next) {
        try {
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                title: TITLE,
                subtitle: 'Insurance Types',
                plural: 'Insurance Types',
                singular: 'Insurance Type',
            });
        }
        catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.psp.insurance_types.index'));
        }
    },
    async store(req, res, next) {
        try {
            // return res.json(req.body);         
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.INSURANCE);
                icon = uploadFile.filename;
            }
            const InsuranceTypeData = {
                ...req.body,
                ...(icon ? { icon } : {}),
            };
            try {
                await InsuranceTypesService.store(InsuranceTypeData);
            } catch (err) {
                if (err.name === 'SequelizeUniqueConstraintError') {
                    return res.json({
                        confirm: true,
                        title: 'Error',
                        type: 'red',
                        message: "Insurance type title must be unique. Please choose another title.",
                    });
                } else {
                    throw err;
                }
            }

            req.flash('success', req.t("insuranceTypes.created"))
            return res.json({
                redirectUrl: route('admin.psp.insurance_types.index')
            });

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.psp.insurance_types.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const insurance_type = await InsuranceTypesService.findByPk(req.params.insuranceId);
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                subtitle: 'Insurance Types',
                plural: 'Insurance Types',
                singular: 'Insurance Type',
                insurance_type
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.insurance_types.index'));
        }
    },
    async update(req, res, next) {
        try {

            const insurance_types = await InsuranceTypesService.findByPk(req.params.insuranceId);
            if (!insurance_types) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'insurance type not found');

            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.INSURANCE);
                req.body.icon = uploadFile.filename;
            }
            try {
                await insurance_types.update(req.body);
            } catch (err) {
                if (err.name === 'SequelizeUniqueConstraintError') {
                    return res.json({
                        confirm: true,
                        title: 'Error',
                        type: 'red',
                        message: "Insurance type title must be unique. Please choose another title.",
                    });
                } else {
                    throw err;
                }
            }

            req.flash('success', req.t("insurance_type.updated"));
            return res.json({
                redirectUrl: route('admin.psp.insurance_types.index')
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.insurance_types.index'));
        }
    },

    async destroy(req, res, next) {
        try {
            const insurance_type = await InsuranceTypesService.findByPk(req.params.insuranceId);

            if (!insurance_type) {
                throw createError(
                    GENERAL_ERROR.NOT_FOUND.code,
                    'insurance type not found'
                );
            }

            const insuranceTypeId = insurance_type.id;
            const isUsed = await InsuranceTypesService.isUsedByInsurance(req.params.insuranceId);

            if (isUsed) {
                await InsuranceTypesService.setInactive(req.params.insuranceId);
                // return res.json(insuranceTypeId);
                req.flash('success', req.t('insurance type update stauts Active'));
                throw new Error('Insurance type has been deactivated because it is currently in use.');

                // req.flash('errors', req.t('Insurance type has been deactivated because it is currently in use.'));
            } else {
                await InsuranceTypesService.destroy(insuranceTypeId);
                req.flash('success', req.t('insurance_type.deleted'));
            }

            return res.redirect(route('admin.psp.insurance_types.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.psp.insurance_types.index'));
        }
    }
}