const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { adminResponse, contentResponse } = require('../../../utils/response');
const AdditionalRatesService = require('../../../services/admin/services/additional_rates.service');
const storageHandler = require('../../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const { Op } = require('sequelize');

const MODEL_NAME = 'admin/additional_rates';
const TITLE = 'Additional Rates'

module.exports = {
    index: async (req, res, next) => {
        try {
            const additionalrates = await AdditionalRatesService.findAllAdditionalRates();
            // return res.json({ additionalrates });
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`,
                {
                    title: 'Additional Rates',
                    subtitle: 'Additional Rates',
                    plural: 'Additional Rates',
                    singular: 'Additional Rate',
                    additionalrates
                }
            );
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.additional.rates.index'));
        }
    },
    async create(req, res, next) {
        try {
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                title: TITLE,
                subtitle: 'Additional Rates',
                plural: 'Additional Rates',
                singular: 'Additional Rate',
            });
        }
        catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.additional.rates.index'));
        }
    },
    store: async (req, res, next) => {
        try {
            // return res.json(req.body);         
            let icon = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.ADDITIONAL_RATES);
                icon = uploadFile.filename;
            }

            const additionalrateData = {
                ...req.body,
                ...(icon ? { icon } : {}),
            };
            const additionalrate = await AdditionalRatesService.store(additionalrateData);

            req.flash('success', req.t("additionalrate.created"));
            return res.redirect(route('admin.additional.rates.index'));

        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.additional.rates.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const additionalrate = await AdditionalRatesService.findByPk(req.params.additionalRateId);
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                singular: 'Additional Rate',
                additionalrate
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.additional.rates.index'));
        }
    },
    async update(req, res, next) {
        try {
            // return res.json(req.body);
            const additionalrate = await AdditionalRatesService.findByPk(req.params.additionalRateId);
            if (!additionalrate) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'additional Rate not found');

            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.ADDITIONAL_RATES);
                req.body.icon = uploadFile.filename;
            }

            additionalrate.update(req.body);
            // return res.json(additional);
            req.flash('success', req.t("additionalrate.updated"));

            return res.redirect(route('admin.additional.rates.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.additional.rates.index'));
        }
    },
    async destroy(req, res, next) {
        try {
            const additionalrate = await AdditionalRatesService.findByPk(req.params.additionalRateId);
            if (!additionalrate) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'additional Rate not found');
            await additionalrate.destroy();

            // return res.json(additionalrate);
            req.flash('success', req.t('additionalrate.deleted'));

            return res.redirect(route('admin.additional.rates.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.additional.rates.index'));
        }
    },
}   