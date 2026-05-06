var express = require('express');
var router = express.Router();
const userAdminController = require('../../controllers/admin/user.admin.controller');
const { createAminUserSchema } = require('../../schema/admin/user.admin.schema');
const permission = require('../../middlewares/admin.middleware').permission;



router.get('/', userAdminController.index); // GET || all users
router.post('/', permission('create-user'), createAminUserSchema, userAdminController.create); // Post || create a user


module.exports = router;
