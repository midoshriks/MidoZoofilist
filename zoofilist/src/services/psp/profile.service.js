// ex:nameModel PspProfileSectionModel
const { DATABASE_MODELS } = require('../../constants/model-names.constant');

const pspPreferenceSectionModel = require('../crud.service')(DATABASE_MODELS.PSP_PREFERENCE_SECTION);
const pspPreferenceModel = require('../crud.service')(DATABASE_MODELS.PSP_PREFERENCE);
const pspPreferenceOptionModel = require('../crud.service')(DATABASE_MODELS.PSP_PREFERENCE_OPTION);
const preferenceGroupModel = require('../crud.service')(DATABASE_MODELS.PREFERENCE_GROUP);

const { Op } = require('sequelize');

const pspProfilerService = {

    findSectionWithQuestionsOptions: async () => {
        return await pspPreferenceSectionModel.findAll(
            [
                {
                    model: DATABASE_MODELS.PSP_PREFERENCE,
                    as: 'pspPreferences',
                    order: [['order', 'asc']],
                    relations: [
                        {
                            model: DATABASE_MODELS.PSP_PREFERENCE_OPTION,
                            as: 'options',
                            separate: true,
                            order: [['order', 'asc']],
                        }
                    ]
                }
            ], [['order', 'asc']], null, { serviceId: null })
    },
    // start --section services--
    findAllOtherServiceSections: async (currentSectionId) => {
        return await pspPreferenceSectionModel.findAll([], [['order', 'asc']], null, {
            serviceId: {
                [Op.ne]: null
            },
            id: {
                [Op.ne]: currentSectionId
            }
        })
    },
    findSectionWhere: async (where) => {
        return await pspPreferenceSectionModel.findAll([], [['order', 'asc']], null, where)
    },
    findSectionByPk: async (pk) => {
        return await pspPreferenceSectionModel.findByPk(pk)
    },
    storeSection: async (data) => {
        data.order = data.order == '' ? 100 : data.order
        return await pspPreferenceSectionModel.create(data);
    },
    updateSectionByPk: async (updateData, id) => {
        updateData.order = updateData.order == '' ? 100 : updateData.order
        return await pspPreferenceSectionModel.update(updateData, { id })
    },
    destroySection: async (id) => {
        return await pspPreferenceSectionModel.destroy({ id });
    },
    // end --section services--


    // start --Preference services--    
    findPreferenceByPk: async (pk) => {
        return await pspPreferenceModel.findByPk(pk)
    },
    findPreferenceByPkWithSection: async (pk) => {
        return await pspPreferenceModel.findByPk(pk, [
            {
                model: DATABASE_MODELS.PSP_PREFERENCE_SECTION,
                as: 'section',
            },
            {
                model: DATABASE_MODELS.PREFERENCE_GROUP,
                as: 'sectionRecords'
            }
        ])
    },
    createPreference: async (data, preferenceGroupsServices) => {
        data.order = data.order == '' ? 100 : data.order
        data.isMandatory = data.isMandatory == 'on' ? 1 : 0
        data.hasOptions = data.hasOptions == 'on' ? 1 : 0
        data.isSingleSelection = data.isSingleSelection == 'on' ? 1 : 0
        const preference = await pspPreferenceModel.create(data);
        if (preferenceGroupsServices && preferenceGroupsServices.length > 0) {
            const preferenceGroupsRecords = [];
            for (const section of preferenceGroupsServices) {
                preferenceGroupsRecords.push({
                    preferenceId: preference.id,
                    sectionId: section.sectionId,
                    serviceId: section.serviceId
                });
            }
            try {
                await preferenceGroupModel.bulkCreate(preferenceGroupsRecords);
            } catch (error) {
                logger.error('Error while creating preference groups:', error);
            }
        }
        return preference;
    },
    updatePreferenceByPk: async (updateData, id, preferenceGroupsServices) => {
        updateData.order = updateData.order == '' ? 100 : updateData.order
        updateData.isMandatory = updateData.isMandatory && updateData.isMandatory == 'on' ? 1 : 0
        updateData.hasOptions = updateData.hasOptions && updateData.hasOptions == 'on' ? 1 : 0
        updateData.isSingleSelection = updateData.isSingleSelection && updateData.isSingleSelection == 'on' ? 1 : 0
        const preference = await pspPreferenceModel.update(updateData, { id })
        if (preferenceGroupsServices) {
            // First, remove existing preference groups for this preference
            await preferenceGroupModel.destroy({ preferenceId: id });

            // Then, add the new preference groups
            const preferenceGroupsRecords = [];
            for (const section of preferenceGroupsServices) {
                preferenceGroupsRecords.push({
                    preferenceId: id,
                    sectionId: section.sectionId,
                    serviceId: section.serviceId
                });
            }
            try {
                await preferenceGroupModel.bulkCreate(preferenceGroupsRecords);
            } catch (error) {
                logger.error('Error while updating preference groups:', error);
            }
        }
        return preference;
    },
    destroyPreference: async (id, sectionId, serviceId) => {
        if (sectionId) {
            // Remove associated preference groups first
            return await preferenceGroupModel.destroy({ sectionId, preferenceId: id, serviceId });
        }
        return await pspPreferenceModel.destroy({ id });
    },
    // end --Preference services--

    // start --option services--
    createOption: async (data) => {
        data.order = data.order == '' ? 100 : data.order
        data.isNeedDescription = data.isNeedDescription == 'on' ? 1 : 0
        return await pspPreferenceOptionModel.create(data);
    },
    findOptionByPkWithQuestionSection: async (pk) => {
        return await pspPreferenceOptionModel.findByPk(pk, [{
            model: DATABASE_MODELS.PSP_PREFERENCE,
            as: 'preference',
            relations: [{
                model: DATABASE_MODELS.PSP_PREFERENCE_SECTION,
                as: 'section',
            }]
        }])
    },
    updateOptionByPk: async (updateData, id) => {
        updateData.order = updateData.order == '' ? 100 : updateData.order
        updateData.isNeedDescription = updateData.isNeedDescription == 'on' ? 1 : 0
        return await pspPreferenceOptionModel.update(updateData, { id })
    },
    destroyOption: async (id) => {
        return await pspPreferenceOptionModel.destroy({ id });
    },
    // end --option services--
}

module.exports = pspProfilerService;

