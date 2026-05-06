const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const PetTypesModel = require('../crud.service')(DATABASE_MODELS.PET_TYPE);

const { Op } = require('sequelize');


module.exports = {
    findAllPetTypes: async () => {
        const types = await PetTypesModel.findAll(
        );
        return types;
    },
    store: async (data, transaction) => {
        const types = await PetTypesModel.create(data, transaction);
        return types;
    },
    findByPk: async (typeId) => {
        return await PetTypesModel.findByPk(typeId);
    },
    update: async (typeId, data) => {
        const types = await PetTypesModel.findOne(typeId);
        if (!types) throw new Error('pet types not found');
        return await types.update(data);
    },
    destroy: async (typeId) => {
        await PetTypesModel.destroy({ id: typeId });
    },

}

