const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
// const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const InsuranceModel = require('../crud.service')(DATABASE_MODELS.INSURANCE);
const UserAcoountsModel = require('../crud.service')(DATABASE_MODELS.USER_ACCOUNT);


const { Op } = require('sequelize');


module.exports = {
    findAllInsurances: async () => {
        const insurances = await InsuranceModel.findAll(
            [
                {
                    model: DATABASE_MODELS.INSURANCE_TYPE,
                    as: 'insuranceType',
                },
                {
                    model: DATABASE_MODELS.PSP_ACCOUNT,
                    as: 'psp',
                    relations: [
                        {
                            model: DATABASE_MODELS.USER_ACCOUNT,
                            as: 'user',
                        }
                    ]
                }
            ]
        );
        return insurances;
    },


    // store: async (data, transaction) => {
    //     const insurance_type = await InsuranceTypesModel.create(data, transaction);
    //     return insurance_type;
    // },
    findByPk: async (insuranceId) => {
        return await InsuranceModel.findByPk(insuranceId);
    },
    // update: async (insuranceId, data) => {
    //     const insurance_types = await InsuranceTypesModel.findOne(insuranceId);
    //     if (!insurance_types) throw new Error('insurance types not found');
    //     return await insurance_types.update(data);
    // },
    // destroy: async (insuranceId) => {
    //     await InsuranceTypesModel.destroy({ id: insuranceId });
    // },

    // isUsedByInsurance: async (insuranceTypeId) => {
    //     const count = await InsuranceModel.count({
    //         insuranceTypeId: Number(insuranceTypeId) // تحويل القيمة لرقم
    //     });

    //     return count > 0; 
    // },

    // setInactive: async (insuranceTypeId) => {
    //     await InsuranceTypesModel.update(
    //         { isActive: 1},
    //         { id: Number(insuranceTypeId) } 
    //     );
    // },

}

