'use strict';

const { Op } = require('sequelize');
const { DATABASE_TABLES } = require('../../constants/model-names.constant');

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(DATABASE_TABLES.APP_NOTIFICATION, [
      {
        notificationAbleId: 1,
        notificationAbleType: 'psp',
        language: 'en',
        icon: 'bell',
        title: 'New Appointment Request',
        body: 'You have a new appointment request from a pet owner.',
        type: 'appointment',
        payload: JSON.stringify({ appointmentId: 123 }),
        externalLink: '',
        isPublic: false,
        readAt: null,
        sentAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        notificationAbleId: 33,
        notificationAbleType: 'petOwner',
        language: 'ar',
        icon: 'calendar',
        title: 'تم تأكيد موعدك',
        body: 'لقد تم تأكيد موعدك مع مقدم الخدمة.',
        type: 'confirmation',
        payload: JSON.stringify({ appointmentId: 456 }),
        externalLink: '',
        isPublic: false,
        readAt: null,
        sentAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        notificationAbleId: null,
        notificationAbleType: 'psp',
        language: 'en',
        icon: 'info',
        title: 'New Feature Available',
        body: 'We just launched a new dashboard for providers!',
        type: 'announcement',
        payload: JSON.stringify({ feature: 'dashboard' }),
        externalLink: 'https://example.com/new-feature',
        isPublic: true,
        readAt: null,
        sentAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(DATABASE_TABLES.APP_NOTIFICATION, {
      title: {
        [Op.in]: [
          'New Appointment Request',
          'تم تأكيد موعدك',
          'New Feature Available'
        ]
      }
    }, {});
  }
};
