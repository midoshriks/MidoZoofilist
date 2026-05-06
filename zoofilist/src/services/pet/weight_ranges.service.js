const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const WeightRangesModel = require('../crud.service')(DATABASE_MODELS.WEIGHT_RANGE);

const { Op } = require('sequelize');


module.exports = {
    findAllWeightRanges: async () => {
        const weightranges = await WeightRangesModel.findAll([
            {
                model: DATABASE_MODELS.PET_TYPE,
                as: 'petType'
            },
        ])
        return weightranges;
    },
    store: async (data, transaction) => {
        const weightranges = await WeightRangesModel.create(data, transaction);
        return weightranges;
    },
    findByPk: async (weightrangeId) => {
        return await WeightRangesModel.findByPk(weightrangeId);
    },
    update: async (weightrangeId, data) => {
        const weightranges = await WeightRangesModel.findOne(weightrangeId);
        if (!weightranges) throw new Error('weightrange not found');
        return await weightranges.update(data);
    },
    destroy: async (weightrangeId) => {
        await WeightRangesModel.destroy({ id: weightrangeId });
    },

}

