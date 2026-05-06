const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');

const WeightRangesService = require('../../../services/pet/weight_ranges.service');
const petTypeService = require('../../../services/pet/type.service');




const MODEL_NAME = 'admin/pet/weight_ranges';
const TITLE = 'Weight Ranges'

module.exports = {
    async index(req, res, next) {
        try {
            const weightranges = await WeightRangesService.findAllWeightRanges();
            // return res.json(weightranges);
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'weight range',
                plural: 'weightRanges',
                singular: 'weight range',
                weightranges,
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    async create(req, res, next) {
        try {
            const types = await petTypeService.findAllePetTypes();
            // return res.json(types);

            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                title: TITLE,
                subtitle: 'weight range',
                plural: 'weightRanges',
                singular: 'weight range',
                types
            });
        }
        catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.pets.breeds.index'));
        }
    },
    async store(req, res, next) {
        try {
            // return res.json(req.body);      
            let image = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.WEIGHTRANGES);
                image = uploadFile.filename;
            }
            const WeightRangeData = {
                ...req.body,
                ...(image ? { image } : {}),
            };
            const weightrange = await WeightRangesService.store(WeightRangeData);

            // let petTypes = req.body.petTypes;
            // if (!Array.isArray(petTypes)) petTypes = [petTypes];
            // petTypes = petTypes.map(pt => Number(pt)).filter(id => !isNaN(id));
            // await breed.setPetTypes(petTypes);

            req.flash('success', req.t("WeightRange.created"))
            return res.redirect(route('admin.pets.weightranges.index'))

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const weightrange = await WeightRangesService.findByPk(req.params.weightrangeId);
            if (!weightrange) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'weightrange not found');
            const types = await petTypeService.findAllePetTypes();
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                subtitle: 'weight range',
                plural: 'weightRanges',
                singular: 'weight range',
                weightrange,
                types
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.weightranges.index'));
        }
    },
    async update(req, res, next) {
        try {
            const weightranges = await WeightRangesService.findByPk(req.params.weightrangeId);
            if (!weightranges) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'weightrange not found');

            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.WEIGHTRANGES);
                req.body.image = uploadFile.filename;
            }
            await weightranges.update(req.body);
            // weightranges.setPetTypes(req.body.petTypes);

            req.flash('success', req.t("weightrange.updated"));
            return res.redirect(route('admin.pets.weightranges.index'));

        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.breeds.index'));
        }
    },

    async destroy(req, res, next) {
        try {
            const weightrange = await WeightRangesService.findByPk(req.params.weightrangeId);
            if (!weightrange) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'weightrange not found');
            await weightrange.destroy();

            // return res.json(weightrange);
            req.flash('success', req.t('weightrange.deleted'));

            return res.redirect(route('admin.pets.weightranges.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.weightranges.index'));
        }
    }
}