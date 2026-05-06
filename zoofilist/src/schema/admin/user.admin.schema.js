const Joi = require('joi');
const route = require('../../helpers/route');
const { logger } = require('../../utils/winston');
const string = Joi.string();
const validator = (schema) => (payload) =>
    schema.validateAsync(payload, { abortEarly: false })

module.exports = {
    createAminUserSchema: async (req, res, next) => {
        const createSchema = Joi.object({
            email: string.email().required().messages({
                "string.email": req.t("validate_email_valid"),
                "string.empty": req.t("validate_email_empty"),
                'any.required': req.t("validate_email_required")
            }),
            roleId: string.required().messages({
                'any.required': req.t("role_type_required")
            })
        })

        try {
            const result = await validator(createSchema)(req.body)
            req.resultValidate = result
            next()
        } catch (error) {
            if (error.isJoi === true) error.status = 422
            if (error.isJoi !== true) logger.error(error)
            error.plt = "AdminError"
            error.backUrl = route('admin.users.index');
            next(error);
        }
    }
}