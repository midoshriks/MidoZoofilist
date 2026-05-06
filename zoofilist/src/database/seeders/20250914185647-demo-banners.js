'use strict';

const { DATABASE_TABLES } = require("../../constants/model-names.constant");

const now = new Date();
const oneWeekLater = new Date();
oneWeekLater.setDate(now.getDate() + 7);

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(DATABASE_TABLES.BANNER, [
      {
        id: 1,
        app: 'PSP',
        languageCode: 'en',
        backgroundType: 'image',
        backgroundFile: 'https://cdn.example.com/banner-psp-1.png',
        appTheme: 'dark',
        position: 1,
        countryCode: 'US',
        displayScreen: 'home',
        action: 'deep_link://pets/123',
        externalLink: null,
        payload: JSON.stringify({ orderId: '123', status: 'approved' }),
        status: 'active',
        minVersionIos: '2.0.0',
        minVersionAndroid: '2.0.0',
        startAt: now,
        isPublic: false,
        endAt: oneWeekLater,
        createdAt: now,
        updatedAt: now
      },
      {
        id: 2,
        app: 'PetOwner',
        languageCode: 'en',
        backgroundType: 'lottie',
        backgroundFile: 'https://cdn.example.com/banner-owner-1.json',
        appTheme: 'both',
        position: 2,
        countryCode: 'US',
        displayScreen: 'addPet',
        action: 'deep_link://pet/create',
        externalLink: null,
        payload: null,
        isPublic: false,
        status: 'active',
        minVersionIos: null,
        minVersionAndroid: '1.5.0',
        startAt: now,
        endAt: oneWeekLater,
        createdAt: now,
        updatedAt: now
      },
      {
        id: 3,
        app: 'both',
        languageCode: 'en',
        backgroundType: 'image',
        backgroundFile: 'https://cdn.example.com/banner-psp-2.png',
        appTheme: 'light',
        position: 3,
        countryCode: 'US',
        displayScreen: 'home',
        action: 'deep_link://offers',
        externalLink: 'https://promo.example.com',
        payload: null,
        status: 'active', // won't appear in API result
        minVersionIos: '3.0.0',
        minVersionAndroid: '3.0.0',
        isPublic: true,
        startAt: now,
        endAt: oneWeekLater,
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(DATABASE_TABLES.BANNER, null, {});
  }
};
