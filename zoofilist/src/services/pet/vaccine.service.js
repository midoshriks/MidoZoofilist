// ex:nameModel PspProfileSectionModel
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const vaccineModel = require('../crud.service')(DATABASE_MODELS.VACCINE);

const { sequelize } = require('../../models');


module.exports = {
    findAll: async () => {
        return await vaccineModel.findAll()
    },
    findByPk: async (pk) => {
        return await vaccineModel.findByPk(pk)
    },
    store: async (data) => {
        return await vaccineModel.create(data);
    },
    updateByPk: async (updateData, id) => {
        return await vaccineModel.update(updateData, { id })
    },
    destroy: async (id) => {
        return await vaccineModel.destroy({ id });
    }
}
