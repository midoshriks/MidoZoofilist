const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const InsuranceTypesModel = require('../crud.service')(DATABASE_MODELS.INSURANCE_TYPE);
const InsuranceModel = require('../crud.service')(DATABASE_MODELS.INSURANCE);
// const InsuranceModel = require('../../../src/services/crud.service')('Insurance');

const { Op } = require('sequelize');


module.exports = {
    findAllInsuranceTypes: async () => {
        const insurance_types = await InsuranceTypesModel.findAll(
            null,
            // [['id', 'DESC']],
        );
        return insurance_types;
    },
    store: async (data, transaction) => {
        const insurance_type = await InsuranceTypesModel.create(data, transaction);
        return insurance_type;
    },
    findByPk: async (insuranceId) => {
        return await InsuranceTypesModel.findByPk(insuranceId);
    },
    update: async (insuranceId, data) => {
        const insurance_types = await InsuranceTypesModel.findOne(insuranceId);
        if (!insurance_types) throw new Error('insurance types not found');
        return await insurance_types.update(data);
    },
    destroy: async (insuranceId) => {
        await InsuranceTypesModel.destroy({ id: insuranceId });
    },

    isUsedByInsurance: async (insuranceTypeId) => {
        const count = await InsuranceModel.count({
            insuranceTypeId: Number(insuranceTypeId) // تحويل القيمة لرقم
        });

        return count > 0; 
    },

    setInactive: async (insuranceTypeId) => {
        await InsuranceTypesModel.update(
            { isActive: 1},
            { id: Number(insuranceTypeId) } 
        );
    },



}

