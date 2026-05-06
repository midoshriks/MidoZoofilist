const { CERTIFICATE_EXTENSIONS } = require("./image-extensions");

module.exports = {
  LOGIN_ATTEMPT_LIMIT: 4,
  PAGINATION: {
    LIMIT: 10,
    PAGE: 1
  },
  SESSION_CONFIG: {
    EXPIRES_IN: 60 * 60 * 1000
  },
  OTP_CONFIG: {
    LENGTH: 6,
    EXPIRATION_MINUTES: 5,
    MAX_SEND_PER_DAY: 20,
    MAX_INVALID_ATTEMPTS: 3,
    STATIC_VALUE: 911119,
    RESEND_VALUE: 922229,
    FORGET_PASSWORD: 933339
  },
  QUIZ_CONFIG: {
    QUESTIONS_LIMIT: 5,
    PASS: 3
  },
  LANG: {
    DEFAULT: 'en',
    SUPPORTED: ['en', 'ar', 'fr', 'de', 'es', 'it', 'pt', 'ru', 'zh']
  },
  GALLERY: {
    MAX_IMAGES_PER_PET: 10,
    MAX_IMAGES_PER_PSP: 15,
    MAX_ASSET_SIZE: 4 * 1024 * 1024, //4MB
  },
  JWT_CONFIG: {
    ACCESS_TOKEN_EXPIRE_IN: '1h',
    REFRESH_TOKEN_EXPIRE_IN: '1y',
  },
  PSP_CONFIG: {
    PREFERENCE_SECTIONS: 'config/psp_preference_sections'
  },
  APP_CONFIG: {
    PSP: {
      APP_TYPE: "PSP"
    },
    PO: {
      APP_TYPE: "petOwner"
    }
  },
  CERTIFICATE: {
    MAX_CERTIFICATES_SIZE: 5 * 1024 * 1024, // in MB
    // MAX_CERTIFICATES_SIZE: 5, // in MB
    MAX_CERTIFICATES_EXTENSIONS: CERTIFICATE_EXTENSIONS
  }
}
