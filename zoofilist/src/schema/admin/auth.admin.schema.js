
const Joi = require('joi');
const string = Joi.string();
const createError = require('http-errors') // handle error
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const validator = (schema) => (payload) =>
    schema.validateAsync(payload, { abortEarly: false })

module.exports = {
    loginSchema: async (req, res, next) => {
        const loginSchema = Joi.object({
            email: string.email().required().messages({
                "string.email": req.t("validate_email_valid"),
                'any.required': req.t("validate_email_required")
            }),
            password: string.required().messages({
                "any.required": req.t("validate_password_required"),
            }),
        })

        try {
            const result = await validator(loginSchema)(req.body)
            req.resultValidate = result
            next()
        } catch (error) {
            if (error.isJoi === true)
                error =  createError.BadRequest(req.t("user.invalid_email_password"))
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.auth.login'));
        }
    },
    resetPasswordSchema: async (req, res, next) => {
        const schema = Joi.object({
            password: string
                .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*])[A-Za-z\\d!@#$%^&*]{8,16}$'))
                .required()
                .messages({
                    'string.pattern.base': 'Password must be 8-16 characters long, include at least one uppercase letter, one lowercase letter, one number, and one special character.',
                    'any.required': 'Password is required.'
                }),
            confirmPassword: string
                .valid(Joi.ref('password'))
                .required()
                .messages({
                    'any.only': 'Passwords do not match.',
                    'any.required': 'Confirm Password is required.'
                })
        }).unknown(true);
        try {
            const result = await validator(schema)(req.body)
            req.resultValidate = result
            next()
        } catch (error) {
            logger.error(error);

            next(adminHandle(req, error, "AdminError", null, route('admin.auth.verify', { token: req.body.token })));
        }
    }
}