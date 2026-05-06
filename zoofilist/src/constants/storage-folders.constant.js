const { PSP, BANNER } = require("../utils/route");

module.exports = {
  STORAGE_FOLDERS: {
    PET: {
      GALLERY: 'pets/gallery',
      TYPES: 'pets/types',
      BREEDS: 'pets/breeds',
      WEIGHTRANGES: 'pets/weightranges',
      PROFILE_BUILDER: {
        SECTIONS: 'pets/sections',
        QUESTIONS: 'pets/questions',
        OPTIONS: 'pets/options',
        VACCINES: 'pets/vaccines',
      },
    },
    INSURANCE: 'insurances',
    APP_NOTIFICATIONS: 'app_notifications',
    PSP: {
      GALLERY: 'psp/gallery',
      QUESTIONS: 'psp/questions',
      CERTIFICATES: (pspId) => `psp/${pspId}/certificates`,
    },
    BANNERS: 'banners',
    BLOGS: 'attachment',
    PREFERENCES: 'preferences',
    ADDITIONAL_RATES: 'additional_rates',
    RATING_CRITERIA: 'rating_criteria'
  }
};