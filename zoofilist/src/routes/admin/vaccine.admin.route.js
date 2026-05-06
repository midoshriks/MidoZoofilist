var express = require('express');
var router = express.Router();
const vaccineAdminController = require('../../controllers/admin/vaccine.admin.controller');
const upload = require('../../utils/multer');
const permission = require('../../middlewares/admin.middleware').permission;



router.get('/', vaccineAdminController.index); // GET || all vaccines
router.get('/create', vaccineAdminController.create); // GET || Create
router.post('/', vaccineAdminController.store); // POST || Store a vaccines
router.get('/:vaccineId/edit', vaccineAdminController.edit);
router.put('/:vaccineId', upload.single('file'), vaccineAdminController.update);
router.delete('/:vaccineId', vaccineAdminController.destroy);



// router.post('/', permission('create-user'), createAminUserSchema, userAdminController.create); // Post || create a user


module.exports = router;