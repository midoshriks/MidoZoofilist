const Joi = require('joi');
const route = require('../../helpers/route');
const { logger } = require('../../utils/winston');
const string = Joi.string();
const validator = (schema) => (payload) =>
    schema.validateAsync(payload, { abortEarly: false })


module.exports = {
    storeSection: async (req, res, next) => {
        const schema = Joi.object({
            title: string.required().messages({
                'any.required': 'Title is required'
            })
        }).unknown(true)

        try {
            const result = await validator(schema)(req.body)
            req.resultValidate = result
            next()
        } catch (error) {
            if (error.isJoi === true) error.status = 422
            if (error.isJoi !== true) logger.error(error)
            error.plt = "AdminError"
            error.backUrl = route('admin.profile.builder.psp.index');
            next(error);
        }
    },
    storeQuestion: async (req, res, next) => {
        const schema = Joi.object({
            sectionId: string.required().messages({
                'any.required': 'Section is required'
            }),
            inputFieldType: string.required().messages({
                'any.required': 'Input Field Type is required'
            }),
            questionText: string.required().messages({
                'any.required': 'Question is required'
            })
        }).unknown(true)

        try {
            const result = await validator(schema)(req.body)
            req.resultValidate = result
            next()
        } catch (error) {
            if (error.isJoi === true) error.status = 422
            if (error.isJoi !== true) logger.error(error)
            error.plt = "AdminError"
            error.backUrl = route('admin.profile.builder.psp.index');
            next(error);
        }
    },
    storeOption: async (req, res, next) => {
        const schema = Joi.object({
            optionText: string.required().messages({
                'any.required': 'Option is required'
            }),
            questionId: string.required().messages({
                'any.required': 'Question is required'
            })
        }).unknown(true)

        try {
            const result = await validator(schema)(req.body)
            req.resultValidate = result
            next()
        } catch (error) {
            if (error.isJoi === true) error.status = 422
            if (error.isJoi !== true) logger.error(error)
            error.plt = "AdminError"
            error.backUrl = route('admin.profile.builder.psp.index');
            next(error);
        }
    }
}