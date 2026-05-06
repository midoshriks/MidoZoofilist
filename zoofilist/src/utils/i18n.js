// localization
const i18n = require("i18next");
const middleware = require("i18next-http-middleware");
const Backend = require("i18next-fs-backend");

// localization
i18n
    .use(Backend)
    .use(middleware.LanguageDetector)
    .init({
        fallbackLng: "en",
        backend: {
            loadPath: "./locales/{{lng}}.json"
        },
        detection: {
            order: ['cookie', 'header'], // Language detection order
            caches: ['cookie'], // Cache the language in cookies
        },
    });

module.exports = { i18n, i18nextMiddleware: middleware };