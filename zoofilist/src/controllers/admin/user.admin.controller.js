const createError = require('http-errors')
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const { sequelize } = require('../../models');
const { adminResponse } = require('../../utils/response');

const { signJwt } = require('../../utils/jwt.utils');
const userService = require('../../services/admin/user.admin.service');
const roleService = require('../../services/admin/role.admin.service');
const { sendEmail } = require('../../services/email.service');

module.exports = {
    // index fn
    index: async (req, res, next) => {
        try {
            const roles = await roleService.findAllRoles();
            return adminResponse(req, res, 200, '../views/admin/users/index.ejs',
                {
                    title: 'Supervisors',
                    roles
                })

        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.dashboard.index'));
        }
    },
    // create fn
    create: async (req, res, next) => {
        const t = await sequelize.transaction();

        try {
            const config = require('config'); // config
            const newUser = await userService.createUser(req.resultValidate, req.t, t);
            let mailSubject = req.t("mail_verification")
            let content = req.t("mail_verification")
            const accessToken = await signJwt(newUser.id, 'UserModel', 'ADMIN_TOKEN_SECRET')
            let html = `<p>Hi <p>, \
                    Please <a href='${config.get('environment.baseUrl')}${route('admin.auth.verify', { token: accessToken })}'>verify</a> your Mail`;
            const sendMail = await sendEmail(newUser.email, mailSubject, content, html);
            if (!sendMail) throw createError(500, req.t("mail_send_failed"))
            await t.commit();
            await userService.saveToken({ token: accessToken, userId: newUser.id });
            req.flash('success', req.t("user.created"))
            return res.redirect(route('admin.users.index'))
        } catch (error) {
            await t.rollback();
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.users.index'));
        }
    }
}