const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');

const PetTypesService = require('../../../services/pet/types.service');



const MODEL_NAME = 'admin/pet/types';
const TITLE = 'Pet Types'

module.exports = {
    async index(req, res, next) {
        try {
            const types = await PetTypesService.findAllPetTypes();
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'PetsTypes',
                plural: 'PetsTypes',
                singular: 'PetType',
                types,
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
                subtitle: 'PetsTypes',
                plural: 'PetsTypes',
                singular: 'PetType',
            });
        }
        catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.pets.types.index'));
        }
    },
    async store(req, res, next) {
        try {
            // return res.json(req.body);         
            let image = null;
            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.TYPES);
                image = uploadFile.filename;
            }
            const PetTypeData = {
                ...req.body,
                ...(image ? { image } : {}),
            };
            await PetTypesService.store(PetTypeData);

            req.flash('success', req.t("pet_typs.created"))
            return res.redirect(route('admin.pets.types.index'))

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const type = await PetTypesService.findByPk(req.params.typeId);
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                subtitle: 'PetsTypes',
                plural: 'PetsTypes',
                singular: 'PetType',
                type
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.types.index'));
        }
    },
    async update(req, res, next) {
        try {
            const types = await PetTypesService.findByPk(req.params.typeId);
            if (!types) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'pet type not found');

            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.TYPES);
                req.body.image = uploadFile.filename;
            }
            await types.update(req.body);

            req.flash('success', req.t("pet_type.updated"));
            return res.redirect(route('admin.pets.types.index'));
            
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.types.index'));
        }
    },

    async destroy(req, res, next) {
        try {
            const type = await PetTypesService.findByPk(req.params.typeId);
            if (!type) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'pet type not found');
            await type.destroy();

            // return res.json(type);
            req.flash('success', req.t('pet_type.deleted'));

            return res.redirect(route('admin.pets.types.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.types.index'));
        }
    }
}