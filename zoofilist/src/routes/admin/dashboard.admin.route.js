var express = require('express');
var router = express.Router();
const DashboardAdminController = require('../../controllers/admin/dashboard.admin.controller');
const { createAminUserSchema } = require('../../schema/admin/user.admin.schema');
const permission = require('../../middlewares/admin.middleware').permission;
const upload = require('../../utils/multer');




router.get('/', DashboardAdminController.index); 







module.exports = router;