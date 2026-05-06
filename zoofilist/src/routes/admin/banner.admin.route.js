var express = require('express');
var router = express.Router();
const bannerAdminController = require('../../controllers/admin/banner.admin.controller');
const { createAminUserSchema } = require('../../schema/admin/user.admin.schema');
// const sectionAdminController = require('../../controllers/admin/pet/section.admin.controller');
const permission = require('../../middlewares/admin.middleware').permission;
const upload = require('../../utils/multer');




router.get('/', bannerAdminController.index); // GET || all Banner

router.get('/create', bannerAdminController.create); // GET || Create
router.post('/', upload.single('file'), bannerAdminController.store); // POST || Store a Banner
router.get('/:bannerId/edit', bannerAdminController.edit); // it's bannerId not bannerId here, controllers, and services
router.put('/:bannerId', upload.single('file'), bannerAdminController.update);
router.delete('/:bannerId', bannerAdminController.destroy);


// router.post('/', permission('create-user'), createAminUserSchema, userAdminController.create); // Post || create a user


module.exports = router;