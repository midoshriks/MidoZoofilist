// ex:nameModel PspProfileSectionModel
const { LANG } = require('../../constants');
const { GENERAL_ERROR } = require('../../constants/errors.constant');
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const petModel = require('../crud.service')(DATABASE_MODELS.PET);
const breedModel = require('../crud.service')(DATABASE_MODELS.BREED);
const createError = require('http-errors')
const { sequelize } = require('../../models');

const { buildTranslationInclude } = require('../../utils/i18n');


module.exports = {
  findAllWhere: async (whereData) => {
    return await petModel.findAll([
      {
        model: DATABASE_MODELS.PET_GALLERY,
        as: 'mainImage',
      },
      {
        model: DATABASE_MODELS.PET_TYPE,
        as: 'petType',
      }
    ]
      , null, null, whereData);
  },
  storeProfile: async (data) => {
    for (const petBreed of data.breeds) {
      const breedRecord = await breedModel.findByPk(petBreed.id)
      if (breedRecord.isOther && !petBreed.otherBreed)
        throw createError(GENERAL_ERROR.BAD_REQUEST.code, 'breeds.otherBreed_required')
    }
    const newPet = await petModel.create(data);
    if (Array.isArray(data.breeds) && data.breeds.length > 0) {
      // Use addBreeds with through options
      for (const petBreedRecord of data.breeds) {
        await newPet.addBreed(petBreedRecord.id, {
          through: {
            otherBreed: petBreedRecord.isOther ? petBreedRecord.otherBreed : null
          }
        });
      }
    }

    return newPet
  },
  findProfileByPk: async (pk, lang) => {
    if (lang == LANG.DEFAULT) {
      return await petModel.findByPk(pk, [
        {
          model: DATABASE_MODELS.PET_GALLERY,
          as: 'mainImage',
        },
        {
          model: DATABASE_MODELS.PET_TYPE,
          as: 'petType',
        },
        {
          model: DATABASE_MODELS.WEIGHT_RANGE,
          as: 'weightRange',
        },
        {
          model: DATABASE_MODELS.BREED,
          as: 'breeds',
        },
        {
          model: DATABASE_MODELS.PET_INFORMATION_SECTION,
          as: 'sections',
        }
      ])
    } else {
      return await petModel.findByPk(pk, [
        {
          model: DATABASE_MODELS.PET_TYPE,
          as: 'petType',
          relations: [
            buildTranslationInclude({
              TranslationModel: DATABASE_MODELS.PET_TYPE_TRANSLATION,
              languageCode: lang
            })
          ]
        },
        {
          model: DATABASE_MODELS.WEIGHT_RANGE,
          as: 'weightRange',
          relations: [
            buildTranslationInclude({
              TranslationModel: DATABASE_MODELS.WEIGHT_RANGE_TRANSLATION,
              languageCode: lang
            })
          ]
        },
        {
          model: DATABASE_MODELS.BREED,
          as: 'breeds',
          relations: [
            buildTranslationInclude({
              TranslationModel: DATABASE_MODELS.BREED_TRANSLATION,
              languageCode: lang
            })
          ]
        }
      ])
    }
  },
  findOne: async (where) => {
    return await petModel.findOne(where)
  },
  findByPk: async (pk) => {
    return await petModel.findByPk(pk)
  },
  store: async (data) => {
    return await petModel.create(data);
  },
  updateByPk: async (updateData, id) => {
    return await petModel.update(updateData, { id })
  },
  update: async (updateData, whereData) => {
    return await petModel.update(updateData, whereData)
  },
  destroy: async (id) => {
    return await petModel.destroy({ id });
  }
}
