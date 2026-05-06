const createError = require('http-errors')
const { adminHandle } = require('../../../utils/ErrorHandler');
const { logger } = require('../../../utils/winston');
const route = require('../../../helpers/route');
const { sequelize } = require('../../../models');
const { adminResponse, contentResponse } = require('../../../utils/response');
const { STORAGE_FOLDERS } = require('../../../constants/storage-folders.constant');
const storageHandler = require('../../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../../constants/errors.constant');

const BreedsService = require('../../../services/pet/breeds.service');
const petTypeService = require('../../../services/pet/type.service');
const PetBreedModel = require('../../../../src/services/crud.service')('PetBreed');




const MODEL_NAME = 'admin/pet/breeds';
const TITLE = 'Breeds'

module.exports = {
    async index(req, res, next) {
        try {
            const breeds = await BreedsService.findAllBreeds();
            // return res.json(breeds);
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'Breeds',
                plural: 'Breeds',
                singular: 'Breed',
                breeds,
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
                subtitle: 'Breeds',
                plural: 'Breeds',
                singular: 'Breed',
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
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.BREEDS);
                image = uploadFile.filename;
            }
            const BreedData = {
                ...req.body,
                ...(image ? { image } : {}),
            };
            const breed = await BreedsService.store(BreedData);

            // let petTypes = req.body.petTypes;
            // if (!Array.isArray(petTypes)) petTypes = [petTypes];
            // petTypes = petTypes.map(pt => Number(pt)).filter(id => !isNaN(id));
            // await breed.setPetTypes(petTypes);

            req.flash('success', req.t("breed.created"))
            return res.redirect(route('admin.pets.breeds.index'))

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    async edit(req, res, next) {
        try {
            const breed = await BreedsService.findByPk(req.params.breedId);
            if (!breed) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'breed not found');
            const types = await petTypeService.findAllePetTypes();
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                title: TITLE,
                subtitle: 'Breeds',
                plural: 'Breeds',
                singular: 'breed',
                breed,
                types
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.breeds.index'));
        }
    },
    async update(req, res, next) {
        try {
            const breeds = await BreedsService.findByPk(req.params.breedId);
            if (!breeds) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'pet breed not found');

            if (req.file) {
                const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.PET.BREEDS);
                req.body.image = uploadFile.filename;
            }
            await breeds.update(req.body);
            // breeds.setPetTypes(req.body.petTypes);

            req.flash('success', req.t("breed.updated"));
            return res.redirect(route('admin.pets.breeds.index'));

        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.breeds.index'));
        }
    },

    async destroy(req, res, next) {
        try {
            const breed = await BreedsService.findByPk(req.params.breedId);

            if (!breed) throw createError(GENERAL_ERROR.NOT_FOUND.code, 'pet breed not found');

            // لو عايز تمنع الحذف لو مرتبط
            const count = await PetBreedModel.count({ breedId: breed.id });

            // return res.json(count);
            if (count > 0) {
                throw createError(409, 'Cannot delete breed, it is in use');
            }

            await breed.destroy();

            // return res.json(breed);
            req.flash('success', req.t('breed.deleted'));

            return res.redirect(route('admin.pets.breeds.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.pets.breeds.index'));
        }
    },

}