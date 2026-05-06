const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../../constants/model-names.constant');
const serviceCriteriaModel = require('../../crud.service')(DATABASE_MODELS.SERVICE_PRICE_CRITERIA);

module.exports = {
    findAllCriteria: async (where) => {
        return await serviceCriteriaModel.findAll(
            null, null, null, where
        );
    },
    store: async (data, transaction) => {
        const criterion = await serviceCriteriaModel.create(data, transaction);
        return criterion;
    },
    findByPk: async (criterionId) => {
        return await serviceCriteriaModel.findByPk(
            criterionId,
            [{
                model: DATABASE_MODELS.SERVICE,
                as : 'service',
            }]
        );
    },
    update: async (data, where) => {
        return await serviceCriteriaModel.update(data, where);
    },
    destroy: async (where) => {
        await serviceCriteriaModel.destroy(where);
    },
}