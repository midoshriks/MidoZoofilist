// ex:nameModel PspProfileSectionModel
const { LANG } = require('../../constants');
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const petTypeModel = require('../crud.service')(DATABASE_MODELS.PET_TYPE);

module.exports = {
    findPetTypeByPk: async (pk, lang) => {
        return await petTypeModel.findByPk(pk, [
            {
                model: DATABASE_MODELS.BREED,
                as: 'breeds',
                order: [['isOther', 'ASC']] // Show "Other" option last
            },
            {
                model: DATABASE_MODELS.WEIGHT_RANGE,
                as: 'weightRanges',
            },
            {
                model: DATABASE_MODELS.VACCINE,
                as: 'vaccines',
                order: [['isOther', 'ASC']] // Show "Other" option last
            }
        ])
    },
    findAllePetTypes: async (lang, where) => {
        return await petTypeModel.findAll(null, null, null, where)
    }
}
