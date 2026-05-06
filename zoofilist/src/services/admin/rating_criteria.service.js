const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const RatingCriteriaModel = require('../crud.service')(DATABASE_MODELS.RATING_CRITERIA);

module.exports = {
    findAllRatingCriteria: async (where) => {
        return await RatingCriteriaModel.findAll(
            [{
                model: DATABASE_MODELS.SERVICE,
                as: 'service',
            }]
        );
    },
    store: async (data, transaction) => {
        const rating_criteria = await RatingCriteriaModel.create(data, transaction);
        return rating_criteria;
    },
    findByPk: async (additionalRateId) => {
        return await RatingCriteriaModel.findByPk(additionalRateId);
    },
    update: async (data, additionalRateId) => {
        const additionalrate = await RatingCriteriaModel.findByPk(additionalRateId);
        if (!additionalrate) {
            throw createError(404, 'Additional Rate not found');
        }
        return await additionalrate.update(data);
    },

    destroy: async (additionalRateId) => {
        await RatingCriteriaModel.destroy({ id: additionalRateId });
    },
}