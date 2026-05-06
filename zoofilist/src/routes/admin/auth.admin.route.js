var express = require('express');
var router = express.Router();
const authAdminController = require('../../controllers/admin/auth.admin.controller');
const { resetPasswordSchema, loginSchema } = require('../../schema/admin/auth.admin.schema');
const auth = require('../../middlewares/auth.middleware');
const route = require('../../helpers/route');

// ## reset password
router.get('/reset-password', authAdminController.showResetPassword); // GET || reset password
router.get('/verify/:token', authAdminController.showResetPassword); // GET || verify email
router.post('/reset-password', resetPasswordSchema, auth.isAuthorize , authAdminController.resetPassword); // POST || reset password


// ## login
router.get('/login', authAdminController.showLogin); // GET || login
router.post('/login',loginSchema, authAdminController.login); // POST || login

// ## logout
router.get('/logout', authAdminController.logout); // GET || login


/* GET home page. */
router.get('/', async function (req, res, next) {
  return res.redirect(route('admin.dashboard.index'))
});

module.exports = router;
