var express = require('express');
var router = express.Router();
const FeedbacksAdminController = require('../../controllers/admin/feedbacks.admin.controller');
const upload = require('../../utils/multer');



router.get('/', FeedbacksAdminController.index); // GET 
// router.get('/:notificationId/show', FeedbacksAdminController.show); // GET
// router.get('/create', FeedbacksAdminController.create); // GET 
// router.post('/', upload.single('file'), FeedbacksAdminController.store); // POST 
// router.get('/:notificationId/edit', FeedbacksAdminController.edit); // GET
// router.put('/:notificationId', upload.single('file'), FeedbacksAdminController.update); // PUT
// router.delete('/:notificationId', FeedbacksAdminController.destroy); // Delete


module.exports = router;