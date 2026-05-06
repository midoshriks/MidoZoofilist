var express = require('express');
var router = express.Router();
const AppNotificationsAdminController = require('../../controllers/admin/app_notifications.admin.controller');
const upload = require('../../utils/multer');



router.get('/', AppNotificationsAdminController.index); // GET 
router.get('/:notificationId/show', AppNotificationsAdminController.show); // GET
router.get('/create', AppNotificationsAdminController.create); // GET 
router.post('/', upload.single('file'), AppNotificationsAdminController.store); // POST 
router.get('/:notificationId/edit', AppNotificationsAdminController.edit); // GET
router.put('/:notificationId', upload.single('file'), AppNotificationsAdminController.update); // PUT
router.delete('/:notificationId', AppNotificationsAdminController.destroy); // Delete


module.exports = router;