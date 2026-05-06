const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../../constants/model-names.constant');
const AdditionalRatesModel = require('../../crud.service')(DATABASE_MODELS.ADDITIONAL_RATE);

module.exports = {
    findAllAdditionalRates: async (where) => {
        return await AdditionalRatesModel.findAll(
            null, null, null, where
        );
    },
    store: async (data, transaction) => {
        const additionalrate = await AdditionalRatesModel.create(data, transaction);
        return additionalrate;
    },
    findByPk: async (additionalRateId) => {
        return await AdditionalRatesModel.findByPk(additionalRateId);
    },
    update: async (data, additionalRateId) => {
        const additionalrate = await AdditionalRatesModel.findByPk(additionalRateId);
        if (!additionalrate) {
            throw createError(404, 'Additional Rate not found');
        }
        return await additionalrate.update(data);
    },

    destroy: async (additionalRateId) => {
        await AdditionalRatesModel.destroy({ id: additionalRateId });
    },
}