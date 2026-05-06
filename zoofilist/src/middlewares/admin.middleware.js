const createError = require('http-errors')
const { logger } = require("../utils/winston");
const { adminHandle } = require('../utils/ErrorHandler');
const can = require('../helpers/permission');

module.exports = {
    setLocals: (req, res, next) => {
        res.locals.confirmAction = req.flash('confirm');
        res.locals.success = req.flash('success');
        res.locals.error = req.flash('error');
        // Add user-specific data
        res.locals.user = req.session.user || null;
        res.locals.can = require('../helpers/permission');
        res.locals.appName = 'ZOOfilist';
        res.locals.echoIsDefined = (value, fallback = null) =>
            typeof value !== 'undefined' && value !== null ? value : fallback;

        // res.locals.user = req.session.user;
        next();
    },
    isAuthenticated: (req, res, next) => {
        if (req.session.user) return next();
        req.flash('error', { message: 'You must be logged in.' });
        res.redirect('/admin/login');
    },
    permission: (permission) => {
        return (req, res, next) => {
            if (!can(req.session.user, permission)) {
                req.flash('error', { message: 'Access Denied' });
                return res.redirect('/admin/dashboard');
            }
            next();
        };
    }

}