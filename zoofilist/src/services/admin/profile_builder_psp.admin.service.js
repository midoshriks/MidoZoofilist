// ex:nameModel pspProfileSectionModel
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const pspProfileSectionModel = require('../crud.service')(DATABASE_MODELS.PSP_PROFILE_SECTION);
const pspProfileQuestionModel = require('../crud.service')(DATABASE_MODELS.PSP_PROFILE_QUESTION);
const pspProfileOptionModel = require('../crud.service')(DATABASE_MODELS.PSP_PROFILE_OPTION);


module.exports = {
    findAllSection: async () => {
        return await pspProfileSectionModel.findAll(null, ['order', 'asc'])
    },
    findSectionWithQuestionsOptions: async () => {
        return await pspProfileSectionModel.findAll([{
            model: DATABASE_MODELS.PSP_PROFILE_QUESTION,
            as: 'questions',
            separate: true,
            order: [['order', 'asc']],
            relations: [{
                model: DATABASE_MODELS.PSP_PROFILE_OPTION,
                as: 'options',
                separate: true,
                order: [['order', 'asc']],
            }]
        }], [['order', 'asc']])
    },
    // start --section services--
    findSectionByPk: async (pk) => {
        return await pspProfileSectionModel.findByPk(pk)
    },
    createSection: async (data) => {
        data.order = data.order == '' ? 100 : data.order
        return await pspProfileSectionModel.create(data);
    },
    updateSectionByPk: async (updateData, id) => {
        updateData.order = updateData.order == '' ? 100 : updateData.order
        return await pspProfileSectionModel.update(updateData, { id })
    },
    destroySection: async (id) => {
        return await pspProfileSectionModel.destroy({ id });
    },
    // start --section services--

    // start --question services--
    findQuestionByPk: async (pk) => {
        return await pspProfileQuestionModel.findByPk(pk)
    },
    findQuestionByPkWithSection: async (pk) => {
        return await pspProfileQuestionModel.findByPk(pk, [{
            model: DATABASE_MODELS.PSP_PROFILE_SECTION,
            as: 'section',
        }])
    },
    createQuestion: async (data) => {
        data.order = data.order == '' ? 100 : data.order
        data.isMandatory = data.isMandatory == 'on' ? 1 : 0
        data.hasOptions = data.hasOptions == 'on' ? 1 : 0
        data.isSingleSelection = data.isSingleSelection == 'on' ? 1 : 0
        return await pspProfileQuestionModel.create(data);
    },
    updateQuestionByPk: async (updateData, id) => {
        updateData.order = updateData.order == '' ? 100 : updateData.order
        updateData.isMandatory = updateData.isMandatory && updateData.isMandatory == 'on' ? 1 : 0
        updateData.hasOptions = updateData.hasOptions && updateData.hasOptions == 'on' ? 1 : 0
        updateData.isSingleSelection = updateData.isSingleSelection && updateData.isSingleSelection == 'on' ? 1 : 0
        return await pspProfileQuestionModel.update(updateData, { id })
    }, 
    destroyQuestion: async (id) => {
        return await pspProfileQuestionModel.destroy({ id });
    },
    // end --question services--

    // start --option services--
    createOption: async (data) => {
        data.order = data.order == '' ? 100 : data.order
        data.isNeedDescription = data.isNeedDescription == 'on' ? 1 : 0
        return await pspProfileOptionModel.create(data);
    },
    findOptionByPkWithQuestionSection: async (pk) => {
        return await pspProfileOptionModel.findByPk(pk, [{
            model: DATABASE_MODELS.PSP_PROFILE_QUESTION,
            as: 'question',
            relations: [{
                model: DATABASE_MODELS.PSP_PROFILE_SECTION,
                as: 'section',
            }]
        }])
    },
    updateOptionByPk: async (updateData, id) => {
        updateData.order = updateData.order == '' ? 100 : updateData.order
        updateData.isNeedDescription = updateData.isNeedDescription == 'on' ? 1 : 0
        return await pspProfileOptionModel.update(updateData, { id })
    }, 
    destroyOption: async (id) => {
        return await pspProfileOptionModel.destroy({ id });
    },
    // end --option services--

}