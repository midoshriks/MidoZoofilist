const { DATABASE_MODELS } = require('../../../constants/model-names.constant');

const preferenceSectionModel = require('../../crud.service')(DATABASE_MODELS.PSP_PREFERENCE_SECTION);
const preferenceModel = require('../../crud.service')(DATABASE_MODELS.PSP_PREFERENCE);
const preferenceOptionModel = require('../../crud.service')(DATABASE_MODELS.PSP_PREFERENCE_OPTION);
const serviceAdminModel = require('../../crud.service')(DATABASE_MODELS.SERVICE);

const { Op } = require('sequelize');

module.exports = {
    // -- section functions --
    findSectionByPk: async (id) => {
        return await preferenceSectionModel.findByPk(id);
    },
    storeSection: async (data) => {
        data.order = data.order == '' ? 100 : data.order
        return await preferenceSectionModel.create(data);
    },
    editSection: async (id, data) => {
        data.order = data.order == '' ? 100 : data.order
        return await preferenceSectionModel.update(data, { id });
    },
    destroySection: async (id) => {
        return await preferenceSectionModel.destroy({ id });
    },
    // end -- section functions --

}