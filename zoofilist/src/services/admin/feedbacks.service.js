const createError = require('http-errors')
const { DATABASE_MODELS } = require('../../constants/model-names.constant');
const FeedbacksModel = require('../crud.service')(DATABASE_MODELS.FEEDBACK);

module.exports = {
    findAllFeedbacks: async (where) => {
        return await FeedbacksModel.findAll(
            null, null, null, where
        );
    },

    findNotificationById: async (notificationId) => {
        return await FeedbacksModel.findByPk(notificationId);
    },

    store: async (data, transaction) => {
        const notification = await AppNotificationsModel.create(data, transaction);
        return notification;
    },

    update: async (data, notificationId) => {
        const notification = await AppNotificationsModel.findByPk(notificationId);
        return await notification.update(data);
    },

    destroy: async (notificationId) => {
        const notification = await AppNotificationsModel.findByPk(notificationId);
        if (!notification) {
            throw new Error('Notification not found');
        }
        return await notification.destroy();
    }

    // destroy: async (additionalRateId) => {
    //     await AdditionalRatesModel.destroy({ id: additionalRateId });
    // },
}