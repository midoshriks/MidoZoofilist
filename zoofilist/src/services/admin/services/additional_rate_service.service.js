const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../../constants/model-names.constant');
const additionalRateServiceModel = require('../../crud.service')(DATABASE_MODELS.ADDITIONAL_RATE_SERVICE);

module.exports = {
    /**
     * Store a new additional rate for a service
     */
    store: async (data, transaction = null) => {
        return await additionalRateServiceModel.create(data, transaction);
    },

    /**
     * Update an existing additional rate
     */
    update: async (id, data) => {
        const additionalRateService = await additionalRateServiceModel.findOne({ id });
        if (!additionalRateService) throw createError(404, 'Additional Rate not found');
        return await additionalRateService.update(data);
    },

    /**
     * Delete an additional rate by ID
     */
    destroy: async (id) => {
        const additionalRateService = await additionalRateServiceModel.findOne({ id });
        if (!additionalRateService) throw createError(404, 'Additional Rate not found');
        return await additionalRateService.destroy();
    },

    /**
     * Find a specific additional rate by ID
     */
    findById: async (id) => {
        return await additionalRateServiceModel.findOne({ id });
    },

    /**
     * Find all additional rates for a given service
     */
    findByServiceId: async (serviceId) => {
        return await additionalRateServiceModel.findAll({
            where: { serviceId }
        });
    }
};
