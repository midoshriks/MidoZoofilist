
const createError = require('http-errors');
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const { adminResponse, contentResponse } = require('../../utils/response');
const { sendEmail } = require('../../services/email.service');
// Services
const notificationTemplateService = require('../../services/admin/notification_template.admin.service');
const userAccountService = require('../../services/user_account.service');
const { APP_CONFIG } = require('../../constants');

const MODEL_NAME = 'admin/notification_views';
const TITLE = 'Notification Templates';


module.exports = {
    index: async (req, res, next) => {
        try {

            const templates = await notificationTemplateService.findAll();
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`, {
                title: TITLE,
                subtitle: 'Manage notification templates',
                plural: 'Templates',
                singular: 'Template',
                templates
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index'));
        }
    },

    create: async (req, res, next) => {
        try {
            const channels = ['email', 'sms', 'push', 'in_app'];
            const languages = ['en'];
            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
                singular: 'Template',
                channels,
                languages,
                notificationAbleTypes: ['PSP', 'PetOwner'],
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index', null, true));
        }
    },

    store: async (req, res, next) => {
        try {
            const { eventKey, channel, name, subject, body, variables } = req.body;

            // 🔒 Force languageCode to 'en'
            const languageCode = 'en';

            // Check if template already exists
            const existingTemplate = await notificationTemplateService.findOne({
                where: { eventKey, channel, languageCode }
            });

            if (existingTemplate) {
                req.flash('error', `Template already exists for: ${eventKey} / ${channel}`);
                return res.redirect(route('admin.notification.templates.index'));
            }

            // Create template
            const template = await notificationTemplateService.create({
                eventKey,
                channel,
                languageCode,
                name,
                notificationAbleType: req.body.notificationAbleType
            });

            // Parse variables safely
            let parsedVariables = null;
            if (variables && variables.trim() !== '') {
                try {
                    const cleanVariables = variables.replace(/\\\"/g, '"');
                    parsedVariables = JSON.parse(cleanVariables);
                } catch (e) {
                    // Delete template if variables are invalid
                    await notificationTemplateService.destroy(template.id);
                    req.flash('error', 'Invalid JSON in Variables field: ' + e.message);
                    return res.redirect(route('admin.notification.templates.index'));
                }
            }

            // Create initial version
            await notificationTemplateService.createVersion({
                templateId: template.id,
                versionNumber: 1,
                subject,
                body,
                variables: parsedVariables,
                status: 'pending'
            });

            req.flash('success', req.t("notification_template.created"));
            return res.redirect(route('admin.notification.templates.index'));

        } catch (error) {
            logger.error(error);

            // Handle unique constraint error
            if (error.name === 'SequelizeUniqueConstraintError') {
                req.flash('error', 'Template already exists with this Event Key and Channel!');
                return res.redirect(route('admin.notification.templates.index'));
            }

            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index', null, false));
        }
    },

    edit: async (req, res, next) => {
        try {
            const template = await notificationTemplateService.findByPk(req.params.templateId);
            const versions = await notificationTemplateService.getVersions(template.id);
            const channels = ['email', 'sms', 'push', 'in_app'];
            const languages = ['en'];

            return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
                singular: 'Template',
                template,
                versions,
                channels,
                languages,
                notificationAbleTypes: ['PSP', 'PetOwner'],
            });
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index', null, true));
        }
    },

    update: async (req, res, next) => {
        try {
            const template = await notificationTemplateService.findByPk(req.params.templateId);
            if (!template) {
                throw createError(404, 'Template not found');
            }

            await template.update({
                name: req.body.name,
                notificationAbleType: req.body.notificationAbleType
            });

            req.flash('success', req.t("notification_template.updated"));
            return res.redirect(route('admin.notification.templates.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index'));
        }
    },

    destroy: async (req, res, next) => {
        try {
            const template = await notificationTemplateService.findByPk(req.params.templateId);
            if (!template) {
                throw createError(404, 'Template not found');
            }

            await notificationTemplateService.destroy(template.id);
            req.flash('success', req.t("notification_template.deleted"));
            return res.redirect(route('admin.notification.templates.index'));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index'));
        }
    },

    createVersion: async (req, res, next) => {
        try {

            const template = await notificationTemplateService.findByPk(req.params.templateId);
            if (!template) {
                throw createError(404, 'Template not found');
            }

            const versions = await notificationTemplateService.getVersions(template.id);
            const latestVersionNumber = versions.length > 0
                ? Math.max(...versions.map(v => v.versionNumber))
                : 0;

            // Parse variables safely
            let parsedVariables = null;
            if (req.body.variables && req.body.variables.trim() !== '') {
                try {
                    const cleanVariables = req.body.variables.replace(/\\\"/g, '"');
                    parsedVariables = JSON.parse(cleanVariables);
                } catch (e) {
                    req.flash('error', 'Invalid JSON in Variables field: ' + e.message);
                    return res.redirect(route('admin.notification.templates.index', { templateId: template.id }));
                }
            }

            await notificationTemplateService.createVersion({
                templateId: template.id,
                versionNumber: latestVersionNumber + 1,
                subject: req.body.subject,
                body: req.body.body,
                variables: parsedVariables,
                status: 'pending',
                notes: req.body.notes
            });

            req.flash('success', req.t("notification_template.version_created"));
            return res.redirect(route('admin.notification.templates.index', { templateId: template.id }));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index'));
        }
    },

    approveVersion: async (req, res, next) => {
        try {
            const version = await notificationTemplateService.findVersionByPk(req.params.versionId);
            if (!version) {
                throw createError(404, 'Version not found');
            }

            await notificationTemplateService.archiveCurrentVersion(version.templateId);

            await version.update({
                status: 'live',
                approvedAt: new Date()
            });

            await notificationTemplateService.updateCurrentVersion(version.templateId, version.id);

            req.flash('success', req.t("notification_template.version_approved"));
            return res.redirect(route('admin.notification.templates.index', { templateId: version.templateId }));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index'));
        }
    },

    rejectVersion: async (req, res, next) => {
        try {
            const version = await notificationTemplateService.findVersionByPk(req.params.versionId);
            if (!version) {
                throw createError(404, 'Version not found');
            }

            await version.update({
                status: 'rejected',
                rejectedAt: new Date(),
                notes: req.body.notes
            });

            req.flash('success', req.t("notification_template.version_rejected"));
            return res.redirect(route('admin.notification.templates.index', { templateId: version.templateId }));
        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index'));
        }
    },

    sendTest: async (req, res, next) => {
        try {

            const version = await notificationTemplateService.findVersionByPk(req.params.versionId);
            if (!version) {
                throw createError(404, 'Version not found');
            }
            const template = await notificationTemplateService.findByPk(version.templateId);
            const { testData, recipient } = req.body;
            const notificationAbleType = template.notificationAbleType;
            const user = await userAccountService.findUserAccount({ email: recipient });


            // Parse test data
            let parsedTestData = user ? notificationAbleType.toUpperCase() === APP_CONFIG.PSP.APP_TYPE.toUpperCase() ? user.psp.dataValues : user.owner.dataValues || {} : {};
            let databaseUser = false;
            if (testData && testData.trim() !== '' && Object.keys(parsedTestData).length === 0) {
                try {
                    parsedTestData = JSON.parse(testData);

                    if (typeof parsedTestData === 'string') {
                        parsedTestData = JSON.parse(parsedTestData);
                    }
                } catch (e) {
                    console.error('Invalid testData:', testData);
                    req.flash('error', 'Invalid JSON in test data: ' + e.message);
                    next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index', null, false));
                }
            }else{
                databaseUser = true;
            }

            // Replace variables in subject and body
            let subject = version.subject || '';
            let body = version.body.replace(/\r?\n/g, '<br>');

            Object.keys(parsedTestData).forEach(key => {
                const regex = new RegExp(`{{${key}}}`, 'g');
                subject = subject.replace(regex, parsedTestData[key]);
                body = body.replace(regex, parsedTestData[key])
            });
            // return res.send({ subject, body, parsedTestData });

            // Log the final message
            if (template.channel === 'email') {
                await sendEmail(recipient, subject, body, body);
                req.flash('success', `Test email sent to: ${recipient} with database user: ${databaseUser}`);
            } else if (template.channel === 'sms') {
                req.flash('success', `Test SMS would be sent to: ${recipient} with database user data: ${databaseUser}`);
            } else {
                req.flash('warning', `Test send not yet implemented for channel: ${template.channel}`);
            }

            return res.redirect(route('admin.notification.templates.index', { templateId: template.id }));

        } catch (error) {
            logger.error(error);
            next(adminHandle(req, error, "AdminError", 'admin.notification.templates.index', null, false));
        }
    }
};