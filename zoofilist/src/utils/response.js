/**
 * Send a standardized JSON response.
 * @param {Object} res - Express response object
 * @param {Number} statusCode - HTTP status code
 * @param {String} message - Message to be sent
 * @param {Object} [data=null] - Optional data payload
 */

const { renderWithLayout, renderContent } = require("../helpers/renderWithLayout");

module.exports = {
    contentResponse: async (req, res, statusCode, viewPath, data = null) => {
        const html = await renderContent(viewPath, {
            t: req.t,
            success: res.locals.success,
            confirmAction: res.locals.confirmAction,
            error: res.locals.error,
            user: res.locals.user,
            appName: res.locals.appName,
            can: res.locals.can,
            nonce: res.locals.nonce,
            echoIsDefined: res.locals.echoIsDefined,
            response: data,
        });

        return res.status(statusCode).send(html);
    },
    adminResponse: async (req, res, statusCode, viewPath, data = null, layoutPath = null) => {
        const html = await renderWithLayout(viewPath, {
            t: req.t,
            success: res.locals.success,
            confirmAction: res.locals.confirmAction,
            error: res.locals.error,
            user: res.locals.user,
            appName: res.locals.appName,
            can: res.locals.can,
            echoIsDefined: res.locals.echoIsDefined,
            nonce: res.locals.nonce,
            response: data,
        }, layoutPath);

        return res.status(statusCode).send(html);
    },
    publicResponse: async (req, res, statusCode, viewPath, data = null) => {
        const html = await renderWithLayout(viewPath, {
            t: req.t,
            response: data,
        }, '../views/public/layout.ejs');

        return res.status(statusCode).send(html);
    },

    homeResponse: async (req, res, statusCode, viewPath, data = null) => {
        const html = await renderWithLayout(viewPath, {
            t: req.t,
            response: data,
        }, '../views/home/layout.ejs');

        return res.status(statusCode).send(html);
    },
    sendResponse: (res, statusCode, message, data = null) => {
        return res.status(statusCode).json({
            status: statusCode < 400 ? 'success' : 'error',
            message,
            response: data,
        });
    },
}

