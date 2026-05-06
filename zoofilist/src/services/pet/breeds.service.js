const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const BreedsModel = require('../crud.service')(DATABASE_MODELS.BREED);

const { Op } = require('sequelize');


module.exports = {
    findAllBreeds: async () => {
        const breeds = await BreedsModel.findAll([
            {
                model: DATABASE_MODELS.PET_TYPE,
                as: 'petTypes'
            },
        ])
        return breeds;
    },
    store: async (data, transaction) => {
        const breeds = await BreedsModel.create(data, transaction);
        return breeds;
    },
    findByPk: async (breedId) => {
        return await BreedsModel.findByPk(breedId);
    },
    update: async (breedId, data) => {
        const breeds = await BreedsModel.findOne(breedId);
        if (!breeds) throw new Error('pet breed not found');
        return await breeds.update(data);
    },
    destroy: async (breedId) => {
        await BreedsModel.destroy({ id: breedId });
    },

}

