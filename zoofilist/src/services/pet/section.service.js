// ex:nameModel PspProfileSectionModel
const createError = require('http-errors');
const { messageError } = require('../../utils/ErrorHandler');
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const { GENERAL_ERROR } = require('../../constants/errors.constant');
const { LANG } = require('../../constants');
const { buildTranslationInclude } = require('../../utils/i18n');
const { destroy } = require('./pet.service');
const petProfileSectionModel = require('../crud.service')(DATABASE_MODELS.PET_INFORMATION_SECTION);
const petProfileInformationModel = require('../crud.service')(DATABASE_MODELS.PET_ADDITIONAL_INFORMATION);
const petProfileOptionModel = require('../crud.service')(DATABASE_MODELS.PET_ADDITIONAL_INFORMATION_OPTION);
const petSectionModel = require('../crud.service')(DATABASE_MODELS.PET_SECTION);


const petProfileService = {
    findAllSections: async () => {
        return await petProfileSectionModel.findAll([
            {
                model: DATABASE_MODELS.PET_TYPE,
                as: 'petTypes',
            }
        ], [['order', 'asc']])
    },
    store: async (data) => {
        data.order = data.order == '' ? 100 : data.order
        return await petProfileSectionModel.create(data);
    },
    findByPk: async (sectionId) => {
        return await petProfileSectionModel.findByPk(sectionId, [
            {
                model: DATABASE_MODELS.PET_TYPE,
                as: 'petTypes',
            }
        ])
    },
    findByPkWithStatus: async (sectionId) => {
        return await petProfileSectionModel.findByPk(sectionId, [
            {
                model: DATABASE_MODELS.PET_SECTION,
                as: 'sectionStatuses',
            }
        ])
    },
    findSectionInformationOptions: async (pk, petTypeId) => {
        return await petProfileSectionModel.findByPk(pk, [
            {
                model: DATABASE_MODELS.PET_ADDITIONAL_INFORMATION,
                as: 'informations',
                separate: true,
                order: [['order', 'asc']],
                where: petTypeId ? { petTypeId } : {},
                relations: [
                    {
                        model: DATABASE_MODELS.PET_TYPE,
                        as: 'petType',
                    },
                    {
                        model: DATABASE_MODELS.PET_ADDITIONAL_INFORMATION_OPTION,
                        as: 'options',
                        separate: true,
                        order: [['order', 'asc']],
                    }
                ]
            }
        ])
    },
    destroy: async (sectionId) => {
        return await petProfileSectionModel.destroy({ id: sectionId }, null, true);
    },
    // pet sections
    updatePetSectionByPk: async (updateData, sectionId) => {
        return await petSectionModel.update(updateData, { sectionId })
    },
    // info services
    storeInfo: async (data) => {
        data.order = data.order == '' ? 100 : data.order
        data.isMandatory = data.isMandatory == 'on' ? 1 : 0
        data.hasOptions = data.hasOptions == 'on' ? 1 : 0
        data.isSingleSelection = data.isSingleSelection == 'on' ? 1 : 0
        return await petProfileInformationModel.create(data);
    },
    findInfoByPk: async (infoId) => {
        return await petProfileInformationModel.findByPk(infoId, [
            {
                model: DATABASE_MODELS.PET_TYPE,
                as: 'petType',
            },
            {
                model: DATABASE_MODELS.PET_INFORMATION_SECTION,
                as: 'section'
            },
            {
                model: DATABASE_MODELS.PET_ADDITIONAL_INFORMATION_OPTION,
                as: 'options',
                separate: true,
                order: [['order', 'asc']],
            }
        ]);
    },
    destroyInfo: async (infoId) => {
        return await petProfileInformationModel.destroy({ id: infoId }, null, true);
    },
    // option services
    findOptionByPk: async (optId) => {
        return await petProfileOptionModel.findByPk(optId,
            [
                {
                    model: DATABASE_MODELS.PET_ADDITIONAL_INFORMATION,
                    as: 'information',
                    relations: [
                        {
                            model: DATABASE_MODELS.PET_INFORMATION_SECTION,
                            as: 'section'
                        }
                    ]
                }
            ]
        );
    },
    storeOption: async (data) => {
        data.order = data.order == '' ? 100 : data.order
        data.isNeedDescription = data.isNeedDescription == 'on' ? 1 : 0
        return await petProfileOptionModel.create(data);
    },
    updateOption: async (data, optId) => {
        return await petProfileOptionModel.update(data, { where: { id: optId } });
    },
    destroyOption: async (optId) => {
        return await petProfileOptionModel.destroy({id: optId}, null, true);
    }
}

module.exports = petProfileService;

