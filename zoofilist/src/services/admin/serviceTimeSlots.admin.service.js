const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const serviceTimeSlots = require('../crud.service')(DATABASE_MODELS.SERVICES_TIME_SLOT);

module.exports = {
    findAll: async (where) => {
        return await serviceTimeSlots.findAll(
            null, null, null, where
        );
    },
    
    store: async (data, transaction) => {
        const timeSlot = await serviceTimeSlots.create(data, transaction);
        return timeSlot;
    },
    findByPk: async (timeSlotId) => {
        return await serviceTimeSlots.findByPk(timeSlotId, 
            [
                {
                    model: DATABASE_MODELS.SERVICE,
                    as: 'service',
                }
            ]
        );
    },
    update: async (data, where) => {
        return await serviceTimeSlots.update(data, where);
    },
    destroy: async (where) => {
        await serviceTimeSlots.destroy(where);
    },
}   