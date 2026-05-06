const createError = require('http-errors')
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const { sequelize } = require('../../models');
const userService = require('../../services/admin/user.admin.service');
const { adminResponse } = require('../../utils/response');
const { LOGIN_ATTEMPT_LIMIT } = require('../../constants');


module.exports = {
    // show reset-password
    showResetPassword: async (req, res, next) => {
        try {
            return adminResponse(req, res, 200, '../views/admin/auth/reset-password.ejs',
                {
                    title: req.t('re Password'),
                    token: req.params.token,
                },
                '../views/admin/auth/layout.ejs'
            )

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.auth.reset-password'));
        }
    },
    // reset password
    resetPassword: async (req, res, next) => {
        const t = await sequelize.transaction();
        try {
            const updateUser = await userService.resetPassword({
                password: req.resultValidate.password,
                payload: req.body.payload
            }, t);
            t.commit();
            req.flash('success', 'Successfully set your password');
            return res.redirect(route('admin.auth.login'))
        } catch (error) {
            await t.rollback();
            logger.error(error)
            next(adminHandle(req, error, "AdminError", null, route('admin.auth.verify', { token: req.body.accessToken })));
        }
    },
    // show login
    showLogin: async (req, res, next) => {
        try {
            return adminResponse(req, res, 200, '../views/admin/auth/login.ejs',
                {
                    title: req.t('re Password'),
                    token: req.params.token,
                },
                '../views/admin/auth/layout.ejs'
            )

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.auth.login'));
        }
    },
    // login
    login: async (req, res, next) => {
        const t = await sequelize.transaction();
        try {
            const { email, password } = req.resultValidate;
            const user = await userService.findUser({ email });
            if (!user) throw createError.NotFound(req.t("user.invalid_credentials"))
                if (!user.active) {
                    throw createError.Forbidden(req.t("user.inactive_account"))
                }

            if (user.locked) {
                throw createError.Forbidden(req.t("user.locked_account"))
            }
            
            // return res.json(await userService.verifyPassword(user, password));
            if (!(await userService.verifyPassword(user, password))) {
                // Increment failedAttempts
                await user.increment('failedAttempts');
                if (user.failedAttempts >= LOGIN_ATTEMPT_LIMIT) {
                    await userService.updateUser({ locked: 1 }, user.id)
                }
                throw createError.Unauthorized(req.t("user.email_password_invalid"))
            }
            await userService.updateUser({ failedAttempts: 0 }, user.id);
            //             // "Remember me"
            //   if (remember) {
            //     req.session.cookie.maxAge = ms(process.env.REMEMBER_ME_DURATION || '30d');
            //   }
            // Set session
            req.session.user = { email, roleId: user.roleId, id: user.id, role: user.role.name };
            return res.redirect(route('admin.dashboard.index'))
        } catch (error) {
            await t.rollback();
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.auth.login'));
        }
    },
    // logout
    logout: async (req, res, next) => {
        try {
            // return res.send(req.sessionID)
            await req.session.destroy();
            await res.clearCookie('connect.sid');
            return res.redirect(route('admin.auth.login'))
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }

    },


}