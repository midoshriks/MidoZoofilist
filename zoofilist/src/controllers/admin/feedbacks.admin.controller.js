const createError = require('http-errors')
const { adminHandle } = require('../../utils/ErrorHandler');
const { logger } = require('../../utils/winston');
const route = require('../../helpers/route');
const { adminResponse, contentResponse } = require('../../utils/response');
const FeedbacksService = require('../../services/admin/feedbacks.service');
const storageHandler = require('../../lib/storage/index.storage');
const { GENERAL_ERROR } = require('../../constants/errors.constant');
const { STORAGE_FOLDERS } = require('../../constants/storage-folders.constant');
const db = require('../../models');
const { DATABASE_MODELS, DATABASE_TABLES } = require('../../constants/model-names.constant');

const { Op } = require('sequelize');

const MODEL_NAME = 'admin/feedbacks';
const TITLE = 'App Feedbacks'

module.exports = {
    index: async (req, res, next) => {
        try {
            const feedbacks = await FeedbacksService.findAllFeedbacks();
            // return res.json({ feedbacks });
            return adminResponse(req, res, 200, `../views/${MODEL_NAME}/index.ejs`,
                {
                    title: 'App Feedbacks',
                    subtitle: 'App Feedbacks',
                    plural: 'App Feedbacks',
                    singular: 'App Feedback',
                    feedbacks
                }
            );
        } catch (error) {
            logger.error(error)
            next(adminHandle(req, error, "AdminError", 'admin.app.feedbacks.index'));
        }
    },

    // show: async (req, res, next) => {
    //     try {
    //         const notification = await AppNotificationsService.findNotificationById(req.params.notificationId);
    //         return contentResponse(req, res, 200, `../views/${MODEL_NAME}/show.ejs`, {
    //             notification
    //         });
    //     } catch (error) {
    //         logger.error(error);
    //         next(adminHandle(req, error, "AdminError", 'admin.app.notifications.show'));
    //     }
    // },

    // async create(req, res, next) {
    //     try {
    //         // const psps = await db[DATABASE_MODELS.PSP_ACCOUNT].findAll({
    //         //     attributes: ['id']
    //         // });

    //         // const owners = await db[DATABASE_MODELS.PET_OWNER_ACCOUNTS].findAll({
    //         //     attributes: ['id']
    //         // });
    //         const psps = await db[DATABASE_MODELS.PSP_ACCOUNT].findAll({
    //             attributes: ['id', 'userId']
    //         });

    //         const owners = await db[DATABASE_MODELS.PET_OWNER_ACCOUNTS].findAll({
    //             attributes: ['id', 'userId']
    //         });

    //         // console.log(owners);
    //         return contentResponse(req, res, 200, `../views/${MODEL_NAME}/create.ejs`, {
    //             title: TITLE,
    //             subtitle: 'App Notifications',
    //             plural: 'App Notifications',
    //             singular: 'App Notification',
    //             // languages: ['en', 'ar'],
    //             // types: ['appointment', 'confirmation', 'announcement'],
    //             notificationAbleTypes: ['PSP', 'PetOwner'],
    //             psps,
    //             owners
    //         });
    //     }
    //     catch (error) {
    //         logger.error(error)
    //         next(adminHandle(req, error, "AdminError", 'admin.app.notifications.index'));
    //     }
    // },

    // store: async (req, res, next) => {
    //     try {
    //         let icon = null;

    //         if (req.file) {
    //             const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.APP_NOTIFICATIONS);
    //             icon = uploadFile.filename;
    //         }

    //         const {
    //             notificationAbleType,
    //             notificationAbleId,
    //             // language,
    //             title,
    //             body,
    //             type,
    //             payload,
    //             externalLink,
    //             isPublic,
    //             // readAt,
    //             // sentAt
    //         } = req.body;

    //         let parsedPayload = null;
    //         if (payload) {
    //             try {
    //                 parsedPayload = JSON.parse(payload);
    //             } catch (e) {
    //                 throw new Error('Payload must be valid JSON.');
    //             }
    //         }

    //         let userId = null;
    //         let notificationAbleTypeValue = null;
    //         let notificationAbleIdValue = null;

    //         // if (isPublic !== '1') { // فقط لو ليست public
    //         if (isPublic === '0') {

    //             if (notificationAbleType === 'PSP') {
    //                 const psp = await db[DATABASE_MODELS.PSP_ACCOUNT].findByPk(notificationAbleId);
    //                 if (!psp) throw new Error('Selected PSP account not found.');
    //                 userId = psp.userId;
    //                 notificationAbleTypeValue = 'PSP';
    //                 notificationAbleIdValue = Number(notificationAbleId);
    //             } else if (notificationAbleType === 'PetOwner') {
    //                 const owner = await db[DATABASE_MODELS.PET_OWNER_ACCOUNTS].findByPk(notificationAbleId);
    //                 if (!owner) throw new Error('Selected Pet Owner account not found.');
    //                 userId = owner.userId;
    //                 notificationAbleTypeValue = 'PetOwner';
    //                 notificationAbleIdValue = Number(notificationAbleId);
    //             } else {
    //                 throw new Error('Invalid notification able type.');
    //             }

    //         }

    //         const notificationData = {
    //             userId,
    //             notificationAbleType: notificationAbleType,
    //             notificationAbleId: isPublic === '1' ? null : notificationAbleIdValue,
    //             language: 'en',
    //             title: title || null,
    //             body: body || null,
    //             type: type || 'announcement',
    //             payload: parsedPayload,
    //             externalLink: externalLink || null,
    //             isPublic: isPublic === '1',
    //             ...(icon ? { icon } : {})
    //         };

    //         await AppNotificationsService.store(notificationData);

    //         req.flash('success', 'Notification created successfully');
    //         return res.redirect(route('admin.app.notifications.index'));
    //     } catch (error) {
    //         logger.error(error);
    //         next(adminHandle(req, error, "AdminError", 'admin.app.notifications.store'));
    //     }
    // },

    // async edit(req, res, next) {
    //     try {
    //         const notification = await AppNotificationsService.findNotificationById(req.params.notificationId);
    //         // console.log(notification);
    //         const psps = await db[DATABASE_MODELS.PSP_ACCOUNT].findAll({
    //             attributes: ['id', 'userId']
    //         });

    //         const owners = await db[DATABASE_MODELS.PET_OWNER_ACCOUNTS].findAll({
    //             attributes: ['id', 'userId']
    //         });
    //         return contentResponse(req, res, 200, `../views/${MODEL_NAME}/edit.ejs`, {
    //             title: TITLE,
    //             subtitle: 'App Notifications',
    //             plural: 'App Notifications',
    //             singular: 'App Notification',
    //             // languages: ['en', 'ar'],
    //             // types: ['appointment', 'confirmation', 'announcement'],
    //             notificationAbleTypes: ['PSP', 'PetOwner'],
    //             notification,
    //             psps,
    //             owners
    //         });
    //     } catch (error) {
    //         logger.error(error);
    //         next(adminHandle(req, error, "AdminError", 'admin.app.notifications.index'));
    //     }
    // },

    // update: async (req, res, next) => {
    //     try {
    //         const notificationId = req.params.notificationId;
    //         const notification = await AppNotificationsService.findNotificationById(notificationId);

    //         if (!notification) {
    //             throw createError(404, 'App notification not found.');
    //         }

    //         let icon = notification.icon;
    //         if (req.file) {
    //             const uploadFile = await storageHandler.upload(req.file, STORAGE_FOLDERS.APP_NOTIFICATIONS);
    //             icon = uploadFile.filename;
    //         }

    //         const { notificationAbleType, notificationAbleId, language, title, body, type, payload, externalLink, isPublic, readAt, sentAt } = req.body;

    //         let parsedPayload = null;
    //         if (payload) {
    //             try { parsedPayload = JSON.parse(payload); }
    //             catch (e) { throw new Error('Payload must be valid JSON.'); }
    //         }

    //         let userId = null;
    //         let notificationAbleTypeValue = notificationAbleType;
    //         let notificationAbleIdValue = null;

    //         // if (isPublic !== '1') { // فقط لو ليست public
    //         if (isPublic === '0') {

    //             if (notificationAbleType === 'PSP') {
    //                 const psp = await db[DATABASE_MODELS.PSP_ACCOUNT].findByPk(notificationAbleId);
    //                 if (!psp) throw new Error('Selected PSP account not found.');
    //                 userId = psp.userId;
    //                 notificationAbleTypeValue = 'PSP';
    //                 notificationAbleIdValue = Number(notificationAbleId);
    //             } else if (notificationAbleType === 'PetOwner') {
    //                 const owner = await db[DATABASE_MODELS.PET_OWNER_ACCOUNTS].findByPk(notificationAbleId);
    //                 if (!owner) throw new Error('Selected Pet Owner account not found.');
    //                 userId = owner.userId;
    //                 notificationAbleTypeValue = 'PetOwner';
    //                 notificationAbleIdValue = Number(notificationAbleId);
    //             } else {
    //                 throw new Error('Invalid notification able type.');
    //             }

    //         }

    //         const notificationData = {
    //             userId,
    //             notificationAbleType: notificationAbleTypeValue,
    //             notificationAbleId: isPublic === '1' ? null : notificationAbleIdValue,
    //             language: 'en',
    //             title: title || null,
    //             body: body || null,
    //             type: type || 'announcement',
    //             payload: parsedPayload,
    //             externalLink: externalLink || null,
    //             isPublic: isPublic === '1',
    //             ...(icon ? { icon } : {})
    //         };

    //         // ✅ هنا نمرر notificationId مع البيانات
    //         await AppNotificationsService.update(notificationData, notificationId);

    //         req.flash('success', 'Notification updated successfully');
    //         return res.redirect(route('admin.app.notifications.index'));

    //     } catch (error) {
    //         logger.error(error);
    //         next(adminHandle(req, error, 'AdminError', 'admin.app.notifications.index'));
    //     }
    // },

    // destroy: async (req, res, next) => {
    //     try {
    //         const notificationId = req.params.notificationId;
    //         const notification = await AppNotificationsService.findNotificationById(notificationId);

    //         if (!notification) {
    //             throw createError(404, 'App notification not found.');
    //         }

    //         await AppNotificationsService.destroy(notificationId);

    //         req.flash('success', 'Notification deleted successfully');
    //         return res.redirect(route('admin.app.notifications.index'));

    //     } catch (error) {
    //         logger.error(error);
    //         next(adminHandle(req, error, 'AdminError', 'admin.app.notifications.index'));
    //     }
    // }
}   