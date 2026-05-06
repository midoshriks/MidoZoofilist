// ex:nameModel PspProfileSectionModel
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const petGalleryModel = require('../crud.service')(DATABASE_MODELS.PET_GALLERY);

const { sequelize } = require('../../models');


module.exports = {
    findAll: async (whereData) => {
        return await petGalleryModel.findAll(null, null, null, whereData)
    },
    findByPk: async (pk) => {
        return await petGalleryModel.findByPk(pk)
    },
    count: async (where) => {
        return await petGalleryModel.count(where)
    },
    storeBulk: async (data) => {
        return await petGalleryModel.bulkCreate(data);
    },
    updateImages: async (petId, positionUpdates) => {
        return await Promise.all(
            positionUpdates.map(async updateData => {
                await petGalleryModel.update(updateData, { id: updateData.imageId, petId })
            })
        )
    },
    deleteImage: async (id) => {
        return await petGalleryModel.destroy({ id });
    }
}
